# Changelog

What has changed in Budgetpedia Toronto's figures, data files, [front page](https://budgetpedia.ca/) and [dashboard](https://budgetpedia.ca/dashboard/), newest first. It's for people who use the figures, or whose scripts read the files.

- **Figures:** amounts or counts that changed.
- **Data files:** files, columns, codes or names that were added or changed, in `output/`, `mappings/` and `data/summaries/`.
- **Dashboard and front page:** what a visitor would notice.
- **Corrections:** mistakes that we found and fixed.

The list starts on December 19, 2026, when the first spreadsheet was published. Each yearly spreadsheet has a revision number, and the earlier revisions stay available. The pages in `docs/` link to them, and explain the changes in more detail.

## 2026-12-30

No figure changed, and no spreadsheet or dashboard page.

**Data files**

- In `mappings/lenses.csv`, the source of *By functions* now names the plan for its two groupings. No grouping changed.
- A new note in `mappings/trend-notes.csv`, and in the notes inside `output/2019-2026.normalized-budget.zip`, on Solid Waste's expenses from 2023 to 2026. Its recoveries rise from $1.2 million in 2022 to $46.8 million in 2025, then fall to $9.5 million in 2026. We think that this is mostly the change in who pays for the blue box program. The dashboard will show the note after its next update.

**Guides and pages**

- New guides: [what each mapping file holds](mappings/README.md), and [how to run the scripts](scripts/README.md), in order, with the checks before publishing.
- `README.md` describes the project as it is now. The PDFs that aren't in the repository take 631 MB, not 460 MB.
- The [2026 page](docs/2026-budget-restated.md) now says that the $342.2 million that Toronto Community Housing gets from the City is our sum of four amounts in the budget book, which doesn't print the total. It also says that the book doesn't name the payer of two of them, $6.3 million together.
- The 2026 page also gives a likely reason for the fall in Solid Waste's recoveries, from the City's 2023 budget notes. It said before that the files don't say why.

## 2026-12-29

**Figures**

- **The operating surplus is lower in every year, by $23.4 to $82.5 million.** Money that the City takes out of a reserve now counts as a transfer, not as revenue. The City's budget counts it as revenue. We don't, because it came in earlier. This moves development charges and Planning Act money out of revenue. There is one exception, the provincial gas tax ($91.6 million a year). We still count it as provincial support, and mark that as our correction to the City's record.

  In millions of dollars, before → now:

  | Year | Revenues | Expenses | Operating surplus |
  |---|---:|---:|---:|
  | 2019 | 12,139.0 → 12,092.9 | 10,447.1 (same) | 1,691.9 → 1,645.9 |
  | 2020 | 12,410.0 → 12,448.5 | 10,588.8 → 10,666.8 | 1,821.3 → 1,781.7 |
  | 2021 | 13,104.5 → 13,050.4 | 11,151.1 (same) | 1,953.5 → 1,899.4 |
  | 2022 | 13,908.4 → 13,841.1 | 11,900.8 (same) | 2,007.6 → 1,940.3 |
  | 2023 | 14,976.0 → 14,893.5 | 12,852.8 (same) | 2,123.2 → 2,040.7 |
  | 2024 | 15,392.7 → 15,316.5 | 13,753.8 (same) | 1,638.9 → 1,562.7 |
  | 2025 | 16,938.8 → 16,890.3 | 15,121.6 → 15,096.6 | 1,817.2 → 1,793.8 |
  | 2026 | 16,945.3 → 16,890.3 | 15,696.2 → 15,671.2 | 1,249.1 → 1,219.2 |

- **More money is shown as going to capital, and less to reserves.** *To capital* now has the special levies (all years), the money the City sets aside from operating revenues for capital (2024 to 2026), what Toronto Water and Solid Waste put aside for capital (2019 to 2021), and a childcare capital fund (2019 to 2023). The City labels these as contributions to reserves. The surplus doesn't change because of this, and the line can now be compared much more closely across the eight years. Some money for capital stays under reserves, such as the vehicle reserves and, from 2019 to 2023, about $40 million a year for the Capital Financing Reserve. *Net reserves* is now below zero in every year. That doesn't mean that the City's reserves shrink by that amount, because much of what goes into reserve funds for capital is now under *To capital*.
- **2025 and 2026: $25.0 million is now an investment, not an expense.** It has a new line, *Investments*, among the internal transfers.
- **2020: $78.1 million for social housing repairs now counts as provincial support.** Before, it was taken off expenses. Revenues and expenses both rise by that amount, so the surplus doesn't change.
- **Staffing: the two parts of the TTC have new estimates for 2020 to 2026.** Wheel-Trans now has the number of positions in the City's budget books (675 in 2026, not 613.9), and the rest of the TTC has what is left. The TTC's total is the same.
- **What hasn't changed:** the City's amounts, the number of rows, and *Taxes and general revenue* for every program in every year.

**Data files**

- New revisions of the spreadsheets: 2026 revision 5, and revision 4 of 2019 to 2025. The earlier ones stay available. The pages in `docs/` list every change.
- In `output/{year}.statement.csv`, 2025 and 2026 have one more line, `Investments`. No column changed in any file.
- In `output/{year}.normalized-budget.csv`:
  - `adj_category` no longer has `Development charges` or `Planning Act contributions`. It has two new values, `Investments` (2025 and 2026) and `Provincial housing funding` (2020).
  - `flag` has new values, such as `special levies`, `development charges` and `Planning Act money`.
  - `rule_id` has new codes: C36 (special levies), C37 and C42 (Toronto Water and Solid Waste, 2019 to 2021), C38 (social housing repairs, 2020) and C39 (investments, 2025 and 2026). In 2025, C21 is now C40. Rows with C03 (money set aside for capital from 2024 to 2026, and the childcare capital fund from 2019 to 2023) now have `To capital` in `adj_category`, not `Contributions to reserves`.
  - In `group_rule_id`, R23 (2020) and R24 (2025, in place of R21) are new, and R16, R20 and E15 (2020) are gone.
- In `output/staffing.csv`, `count_method` has `budget book's Wheel-Trans count` in place of `TTC split by pay`.
- New: `mappings/staffing-categories.csv` and `mappings/staff-positions.names.csv`. They hold choices that were in our scripts before.

**Dashboard and front page**

- Dashboard 1.9.0: ***Net cost* is now *Net operating*, and has the opposite sign.** It is revenues less expenses, so a program that brings in more than it costs is above zero. Most programs are below zero, because taxes pay for them. Saved links still open, but show the figure with the new sign.
- *Weak points and issues*, in About, is a longer version of *Weak points*. It has the issues that we found in the City's files, and the limits of our own work.
- In *Where all the money goes*, one part is now *To reserves, capital and investments*.
- There are seven new notes on years that can't be compared. Two are gone, because those years can now be compared.
- The front page's chart has the new figures. Its text now says that the surplus alone doesn't cover capital costs, debt principal and the investment, and that money from reserves makes up the difference.

**Corrections**

- The spreadsheets now have the wording on Planning Act money that the pages have had since December 27, and the 2019 one no longer has the note that started from a rounded amount.

## 2026-12-28

**Dashboard and front page**

- Dashboard 1.8.0: **in Trend, you can click most names to look inside them, whichever lens the breakdown uses.** For example, select Toronto Police Service, break it down *By inputs*, and click *Outsourcing* to follow its parts from 2019 to 2026. Before, names opened only when the breakdown used the same lens as the selection. The totals inside are the same as the line's. Older links still work. No figure changed.
- Every trend now has the row of links that says where you are, and takes you back up.
- On a phone, tap a name in a trend chart, and a *Look inside* button appears below the chart.
- *Select* is now *Select, by lens*, and *Break down* is *Further breakdown, by lens*.
- Chart titles are shorter. They name the selection only, and the line below says what it's part of.
- In the second row of settings, the grey band is behind the three settings that say how figures are shown. *Programs*, which chooses which programs count, is on white.
- Dashboard 1.8.1: on a phone, opening a name in a trend, or using the row of links, now brings you back to the top and left edge of the new trend. Before, its title could be out of sight.
- Dashboard 1.8.2: **a trend now says when its unit was in another area.** For example, *Parks and Recreation* was under *Community and Social Services* until 2025, so *By org units* shows it there with a dash for 2026. The line under the title now gives the years left out and where the unit was. On the page, a line points to *In the 2026 structure*, which shows all the years in one trend. Six units left out years only because their area, *Internal Corporate Services*, was renamed *Corporate Services* in the 2023 budget, and the page says so.
- When a unit or service was published under another name, its trend now says so, with the years: "Published as Yonge-Dundas Square (2019 to 2024)."
- Both sentences are also in the citation, the saved chart and the downloaded table.
- Switching between *As published* and *In the 2026 structure* now keeps the program, agency or service you selected, even where its name or area differs. Before, it could take you back to the whole City.
- In Trend, lines with the same service name now show the program, not our code: *Corporate Accounts (Non-Program Expenditures)*, not *Corporate Accounts (S012)*. Older links still work.
- The names of downloaded trend files are longer, so that two selections don't share one. Files from the 2026 structure have `-2026-structure` in their name.
- *By inputs*, the level *City's category* is now *City category*. The heading in the table of rows is unchanged. No figure changed.

**Corrections**

- **In Trend, *By org units*, about 40 units were missing the years in which the City spelled their name differently** (fixed in 1.8.1). For example, *Policy, Planning, Finance & Administration*, selected in 2024, had dashes for 2025 and 2026, when the City's file calls it *Policy, Planning, Finance and Admin*. The small print beside them was wrong about why. Those years are now filled in, and match the unit's line one level up. No amount that was shown before has changed. The title now gives the unit's latest name, as *By program* does, even for years when it had another. A unit that moved to another area still shows dashes for the years that it was in the other one.
- **In Trend, the page gave the wrong reason for the dashes of a unit that had moved to another area** (fixed in 1.8.2). It said that another program may have had it, or, in staffing, that no staff were budgeted there. The unit had a budget in those years, under the other area.

## 2026-12-27

**Dashboard and front page**

- Dashboard 1.7.0: **in Trend, *Break down* now has the same four choices as the other views:** *By program*, *By inputs*, *By org units* and *By functions*. So one selection, such as a program, can be followed over the years by any of them. A choice with nothing to show is greyed out, and the page says why. Older links still work. No figure changed.
- **Trend now draws a chart of the total, as one line, where the parts can't be charted.** Commitment items aren't matched across years, and some selections have nothing to split. Before, there was only a table.
- **Line charts now show every year from 2019 to 2026, and leave a gap where a year has no figure.** Before, most of them left out years in which none of their lines had a figure, and joined a line across its missing years.
- In a trend by service or activity, the page now says that a dash means the service or activity isn't in the selection's budget that year, and, where it could have moved, that another program may have had it. Before, it said that it wasn't in that year's budget at all.
- The names of downloaded trend files now say which *Break down* choice was used, when it isn't the one that the selection was made with.
- The second row of settings is on a pale grey band.
- Dashboard 1.7.1: under the Budgetpedia groupings of *By functions*, which hold whole programs, the page suggests another way to see a program's services only where that way leads to them. Before, it often suggested one that didn't, such as for City Council.
- In Trend, with the whole City selected by *By inputs* and the measure on where all the money comes from or goes, choosing another *Break down* lens no longer leaves you stuck: *By inputs* stays available as the way back.
- About now says when a name in a trend can be clicked. No figure changed.
- Dashboard 1.7.2: the *Programs* setting is now last in the second row, after a bar, because it chooses which programs count, and the settings before it say how the figures are shown.

**Data files**

- New: `data/summaries/2019-2026.net-budgets.csv`. It has every line, subtotal and total of the table of net expenditures in the City's budget books for 2019 to 2026, with each year's own budget in thousands of dollars, the label as published, and the page of the PDF. It lets you compare our figures for a program with the City's printed ones without opening eight PDFs. The figures are as printed, with brackets turned into minus signs. An empty figure means that the book prints none, which isn't the same as 0. Two of the 2019 book's totals don't add up, and the `note` column says so.

**Corrections**

- **The 2019 spreadsheet (revision 3) has one amount in a note that is slightly too high.** On *Open items*, revenues without the federal money for refugees should be $12,093.5 million, not $12,093.6 million, because the note started from a rounded amount. The page for 2019 has the right figure. The next revision will correct the note. No total changes.
- **The pages for all eight years now say that Planning Act money is paid by "property owners",** without "mostly developers", which was our wording and not the City's. Each page lists its changes. No figure changed. The spreadsheets will follow with their next revisions. The reasons for rule C19 in `mappings/{year}.classification.csv` and rule R20 in `mappings/{year}.groups.csv` have the same change.

## 2026-12-26

**Figures**

- **Some 2022 staffing figures changed.** Council's 2022 staff counts for the Housing Secretariat and for Shelter, Support and Housing Administration are from before services moved between them, and the budget's pay is from after most of the move. So the two programs now share one average: $118,259 in pay and $21,481 in support per position. Before, Shelter showed $107,322 and $21,872, and the Housing Secretariat had no figures. The groups that hold them changed too. For the whole City in 2022, positions go from 55,136.2 to 55,186.2, average pay from $111,590 to $111,812, and average support from $19,075 to $19,070. No other year changed, and no dollar amount in the budgets changed.

**Data files**

- `output/staffing.csv`: the two 2022 rows above. The `count_method` column has a new value, `measured together`, for two programs that share one average. `mappings/staff-positions.estimates.csv` has the reasons.
- `mappings/trend-notes.csv` has a new note, for 28 in all: the staffing of these two programs between 2022 and 2023. Its `measures` column can now say `staffing`, for a note that is only about staffing figures. The note on COVID-19 support now says that some programs also had smaller amounts in their own budgets. The notes in `output/2019-2026.normalized-budget.zip` have both changes. No figure in the zip changed.
- `output/2019-2026.normalized-budget.zip`: the table has a new column, `activity_code`, just before `produced_on`. It gives the activity's code in the 75 services that have activity codes, and is empty in the others. The guide in `docs/2019-2026-all-years-table.md` explains it. No figure in the table changed.
- `mappings/trend-notes.csv` has 15 more notes, for 43 in all, on activities that can't be compared across some years. The note on City Planning in 2026 now covers one of its activities too. The notes in the zip have both changes.
- `mappings/support-notes.csv` has a new note, on the Parking Authority in 2021, and a new kind, `alone`, for a note that shows only when its year is shown by itself.

**Dashboard and front page**

- Dashboard 1.6.2: **in Trend, a program with only one service in the year shown now has a line for each activity,** and each activity of that year opens with a click. Before, it had a line for each service that the program had in any year. This changes Toronto Shelter and Support Services (2024 to 2026) and Environment & Climate (2020 to 2025), under *By program* and in the 2026 structure of *Organization*. No total changed. Some notes on years now show with these two programs' trends in more places.
- Dashboard 1.6.0: **a trend by activity now follows each activity through a change of name**, in the 75 services whose activities have codes. The table gives the earlier names. Before, a renamed activity was two lines.
- **A trend of a service now follows it when it moves to another program,** and the page says which program had it in which years. Before, the trend stopped at the move. 13 services were in more than one program, so their trends show more money in some years than before. Under *Organization*, a trend of a service, or of something inside it, also continues when the area above it was renamed or reorganized.
- **More groups in the City service groupings have staffing figures.** A program now counts as whole in a group that holds all of its direct service costs, because the staffing measures use only those costs. Two programs are added to their groups' figures: Toronto Police Service in 2024 and TTC Conventional in 2026. No other staffing figure changed. So Public & Community Safety in 2024 and Streets, Parking & Transportation in 2026 now have figures, and the figures of the larger groups that hold them, Community & People and Services & Payments, changed in those years.
- In One panel, the bars of the *average total per position* are split into pay and support.
- In the rows behind a figure, and in their download, the source comes last. In the download, that's five columns: `source_file`, `source_sheet`, `source_row`, `row_kind` and `entry_id`. A script that reads that download by column position needs a change.
- The last row of the property tax page is now named "Property tax and special levies pay the rest", because its amount includes both.
- In Compare, the first row of the measurements names both sides when A is expenses and B is revenues.
- The dashboard is no longer marked "beta".
- Dashboard 1.5.1: **in Trend, click a name to look inside it**, in the chart or in the table. A click on a line still highlights it. On a phone, tap a name in the table.
- **Only you change the settings and the lenses.** The dashboard used to switch some of them when a selection had nothing to show. Now your choice stays on, and the page says why there is nothing to show. Choices that can't apply are greyed out.
- Staffing has a new figure, the *average total per position*: average pay and average support added together. One panel, Compare and Trend all have it, and links can ask for it with `staff=total`.
- In One panel, the staffing averages have bars, and *Chart* now works with staffing: it draws the list of programs or groups, one measure at a time.
- *Where all the money comes from* and *Where all the money goes* now show for the whole City under every lens, except *By inputs* in Trend. In Compare, they stay on when *Figures* is set to Staffing.
- The lens buttons are on a line of their own, and the chosen lens is orange, so that it doesn't look like a setting. The settings have a title. On a phone, the button "Results" is now "Break down".
- The property tax page has a note on the Parking Authority's shortfall in 2021.

**Corrections**

- Six of the 15 new notes were reworded in dashboard 1.6.1, in `mappings/trend-notes.csv` and in the zip. The note on Emergency Shelter & Related Support in 2021 said that the City's budget note puts temporary shelter sites at $281.3 million. That amount is for all of Shelter's pandemic costs. The other five now name the service or activity that they are about.
- Dashboard: with a type such as Expenses selected under *By inputs*, *Measure* could name a different measure from the one shown. It now says "Set by your selection".
- Dashboard: a small "null" no longer appears beside a line's name in a trend chart, and the explanation of the parking tag positions no longer shows twice.

## 2026-12-25

**Data files**

- New: `mappings/codes.activities.csv`. It gives each activity one code across the years, for the 75 services that have two or more named activities in any year, so that an activity can be followed when its name changes. It gives a reason for each match. The dashboard and the table of all eight years don't use these codes yet.
- New: `mappings/program-functions.budgetpedia.csv`. It places each program, whole, in one of the Budgetpedia groups, the same one in every year, with a reason. It replaces `service-functions.budgetpedia.csv`, which placed services one by one. The old file stays, with every row marked as replaced.
- `mappings/trend-notes.csv` has a new note, for 27 in all: the ferries in 2026. The notes in `output/2019-2026.normalized-budget.zip` have it too. No figure in the zip changed.
- New: `mappings/support-parts.csv`, `mappings/support-successors.csv` and `mappings/support-notes.csv`, the decisions behind the dashboard's new property tax page: which rows are in which part of the City's corporate accounts, where a program that has ended is placed, and the notes about particular years.

**Dashboard and front page**

- Dashboard 1.5.0: a new page, [How the budget adds up to the property tax](https://budgetpedia.ca/dashboard/?view=property-tax). It shows what each group of programs needs from taxes and general revenue, what the City's corporate accounts provide, and the property tax that pays the rest, for any year from 2019 to 2026 or any two side by side. The table can be downloaded, cited and printed on one page. The figures in the other views haven't changed.
- The front page links to the new page, below the chart.
- Dashboard 1.4.0: **some group totals changed** in the Budgetpedia groupings, under *By functions*. Each program is now whole, in one group, where its services used to be split among groups. Seven programs are affected: Housing Secretariat; Facilities, Real Estate, Environment and Energy; Economic Development and Culture; Environment, Climate and Forestry; Fleet Services; Policy, Planning, Finance and Administration; and Social Development. Five of the eleven groups have new totals. For example, Support services in 2021 was $5,530.4M and is now $5,572.8M. An older link to one of these groups opens with the new figure. The City's totals, and the figures of each program, didn't change. Services now show only in the City service groupings.
- Staffing figures now show for every Budgetpedia group that has staff, with a list of its programs. A group in the City service groupings has them where its whole programs hold at least half of the positions, and the programs left out are named.
- A note says when a service moved from one program to another.
- The path above the figures is now made of links, and the year is beside its figure.
- Staffing trends have a row for *The rest*, clicks near a line in a trend chart pick the nearest line, the full version number shows, and the dashboard fits windows down to 950 pixels wide.
- Dashboard 1.3.2: every trend chart now has a table of all the years below it, with a dot in each line's colour. On phones, the table scrolls sideways while the names stay in view, and tapping a line's name highlights the line. The popup over the chart is gone on phones.
- Links to other sites open in a new tab.
- When a link asks for something that the chosen filter leaves out, the notice now says so. It used to say that the selection wasn't in that year's budget.
- More programs now say when their *Taxes and general revenue* matches the net budget in the City's budget book.
- Printed trend tables no longer break words in the middle.

**Corrections**

- Dashboard: under the two measures added in 1.3.0, Transit Expansion in 2020 showed $705,439.85 coming in and going out. Its costs add up to 37 cents below zero, so there is nothing to show, and the page now says so. An offset larger than the cost it reduces had been counted as revenue. No other figure changed.

## 2026-12-24

**Data files**

- New: `output/2019-2026.normalized-budget.zip`, with every row of all eight years in one table. The zip also has prices and population, notes on years that can't be compared, a list of services that moved between programs, and [a guide](docs/2019-2026-all-years-table.md). Its figures are the same as in the yearly files.
- New: `mappings/program-book-net.csv`. It lists the programs and years where what a program needs from taxes and general revenue, as we work it out, matches its net budget in the City's budget book. It also lists where the only difference is the subsidy to Toronto Community Housing.
- `mappings/trend-notes.csv` has a new last column, `measures`, which names the one measure that a note belongs to. Empty means all of them. It also has three more notes, for 26 in all: federal money for shelters in 2025, court fines in 2025, and COVID-19 support from 2021 to 2023. The notes in the zip have the same changes.

**Dashboard and front page**

- Dashboard 1.2.0: a layout for phones.
- Dashboard 1.2.1: fixes to the phone layout, and clearer wording about opening a bar to see what's inside it.
- Dashboard 1.3.0: two new measures, *Where all the money comes from* and *Where all the money goes*. They count money from other City programs, reserves and capital as well as outside money. What a program still needs after that is shown as *Taxes and general revenue*, which is our calculation. They work for the whole City, groups and programs, and in Compare and Trend. No figure under the other measures changed.
- Dashboard 1.3.0 also has the three new notes on years that can't be compared, a line under *Net cost* saying that it leaves out transfers, and charts whose names and amounts are no longer cut off on narrow phones.
- The front page links to the table of all eight years, and says more about the dashboard and about Alex Freeman's analysis.

**Corrections**

- `mappings/program-scope-changes.csv` has 12 services that moved between programs, not 13. Facilities Management didn't move in 2026: one row of $0.04 has the same name under another program. The list in the zip is corrected too.

## 2026-12-23

**Figures**

- Staff positions: 13 operating counts for 2020 and 2021 now come from the City's approved budget notes, instead of our estimates. One count changed: Parks, Forestry and Recreation in 2020, from 4,482.2 to 4,481.2.

**Data files**

- `mappings/trend-notes.csv` has three more notes on years that can't be compared, for 23 in all.

**Dashboard and front page**

- The dashboard is public. It follows programs, services and categories from 2019 to 2026.
- Dashboard 1.1.0: notes about the World Cup, City Planning and housing, and small fixes.
- Dashboard 1.1.1: the new staff counts, and small fixes.
- Visits to the front page and the dashboard are now counted, without cookies. A notice on both says what is counted.

## 2026-12-22

**Data files**

- New: `output/staffing.csv`, with operating positions, pay and support by program and year. It gives the source of each count, and says which are estimates.
- New in `mappings/`:
  - codes that stay the same from year to year, for services, categories and sub-categories: `codes.services.csv`, `codes.categories.csv` and `codes.sub-categories.csv`
  - services grouped by what they do, in our version and the City's: `service-functions.budgetpedia.csv` and `service-functions.city.csv`
  - notes on years that can't be compared: `trend-notes.csv`
  - our estimates of staff positions, and the program code for each count: `staff-positions.estimates.csv` and `staff-positions.program-codes.csv`
  - settings for the dashboard: `lenses.csv` and the files that start with `lens-`

## 2026-12-21

No figure changed.

**Data files**

- The statement line `Property tax` is now `Property tax and special levies`, in all eight years. **If your script looks for the old name, change it.** The new name is in the `group` column of `output/{year}.statement.csv` and `output/{year}.normalized-budget.csv`.
- New in `mappings/`:
  - one code for each program in all years: `codes.programs.csv`
  - where each program sits in the City's organization: `codes.org-areas.csv`, `program-organization.csv` and `organization-sources.csv`
  - services that moved between programs: `program-scope-changes.csv`
  - tidied names for a few of the City's labels: `display-labels.csv`
  - which programs are tax-supported and which are rate-supported: `filters.csv` and `program-filters.csv`
- Spreadsheets with the new line name: 2026 revision 4, and revision 3 of 2019 to 2025.

## 2026-12-20

**Figures**

- **Revenues and expenses are $30 million to $37 million lower in every year. No operating surplus changed.** Some money that moves inside the City was counted as both a revenue and a cost. It no longer is:
  - Payments from the City's own agencies and boards, and transfers from the Parking Authority, now lower the programs' costs, on the line `Offsets`. This is most of the change.
  - Exhibition Place's rent subsidy for the Royal Agricultural Winter Fair is out of both revenues and expenses, because the City pays itself.
  - For 2022 to 2026, payments labelled from and to "current" are now internal charges, as they already were for 2020 and 2021.

  In millions of dollars:

  | Year | Revenues before | Revenues now | Expenses before | Expenses now | Operating surplus |
  |---|---:|---:|---:|---:|---:|
  | 2019 | 12,174.2 | 12,139.0 | 10,482.3 | 10,447.1 | 1,691.9 |
  | 2020 | 12,447.0 | 12,410.0 | 10,625.7 | 10,588.8 | 1,821.3 |
  | 2021 | 13,134.5 | 13,104.5 | 11,181.1 | 11,151.1 | 1,953.5 |
  | 2022 | 13,943.5 | 13,908.4 | 11,935.9 | 11,900.8 | 2,007.6 |
  | 2023 | 15,009.8 | 14,976.0 | 12,886.6 | 12,852.8 | 2,123.2 |
  | 2024 | 15,427.0 | 15,392.7 | 13,788.1 | 13,753.8 | 1,638.9 |
  | 2025 | 16,973.6 | 16,938.8 | 15,156.3 | 15,121.6 | 1,817.2 |
  | 2026 | 16,981.5 | 16,945.3 | 15,732.3 | 15,696.2 | 1,249.1 |

- Amounts in `output/` are now rounded to the cent. Four of the City's amounts had fractions of a cent.

**Data files**

- New: the restated budgets for 2022, 2021, 2020 and 2019, each with a page in `docs/` and a spreadsheet, revision 1.
- Spreadsheets with the new figures: 2026 revision 3, and revision 2 of 2019 to 2025.

**Dashboard and front page**

- The front page is public. Its chart was added the same day.

## 2026-12-19

**Data files**

- First spreadsheets published: the restated budgets for 2026, 2025, 2024 and 2023, revision 1. Each year has a page in `docs/`, and its files in `output/`.
- 2026 revision 2 has new wording. No figure changed.
- New in `data/summaries/`: staff positions by program, 2019 to 2026, and Toronto's yearly price index and population.

**Corrections**

- The page for 2026 said that fines and penalties include those for late property tax. They are probably in investment income instead, and the page now says so. No figure changed.
