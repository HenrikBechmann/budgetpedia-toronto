# Mappings

Every judgement behind the restated budgets and the dashboard, in small tables. Each judgement has a reason, a source or a note, and a `status` that says who approved it and when. Three kinds of file have only the status, because they restate or check what is approved elsewhere: `{year}.added-labels.csv`, the `expected` files, and the two files of levels. `category-names.2019-2026.csv` has no status.

- **The words in `status`:** a row starts with `approved`, `proposed`, `replaced` (kept for readers, but no longer used) or `withdrawn` (a code that isn't used again). No row is `proposed` now. These words stay as they are, because scripts read them, ours and other people's.
- **Who changes them:** Henrik, or Claude with Henrik's approval. Approval comes first.
- **Amounts:** only the journal entries hold amounts that go into the output. Other amounts are there to check a rule, or are quoted in the words of a note.
- **The City's labels stay as published.** Names and codes of ours are in columns of their own.
- **Years** are written as a year (`2021`) or a range (`2019-2026`). Some tables can have several, joined by a semicolon (`2019;2021-2023`).

## One set for each year

`{year}` is 2019 to 2026. `scripts/normalize_year.py` reads all six.

| File | What it holds |
|---|---|
| `{year}.journal-entries.csv` | The rows that we add, with their amounts, labels, reasons and sources |
| `{year}.classification.csv` | The rules that change how the City's rows are treated, such as counting a reserve draw as a transfer. The first rule that matches a row wins, so the order matters |
| `{year}.groups.csv` | The rules that sort revenues and expenses into the statement's groups. The first match wins here too |
| `{year}.added-labels.csv` | Approved labels by journal entry, line and column: every `(added)` label, and every service, activity, category, sub-category and commitment item on a balancing line |
| `{year}.expected-totals.csv` | The totals that the approved mappings should give, by statement line |
| `{year}.expected-classification.csv` | The rows and amounts that they should give, by type, category, offset and flag |

The `expected` files, and the `expected_rows` and `expected_amount` columns in the rules, don't prove that a rule is right. They prove that it still does what was approved.

## Codes, which stay the same when a name changes

| File | What it holds |
|---|---|
| `codes.programs.csv` | One code for each unit (division, agency or office) in all years, with its published names. Renames keep the code |
| `codes.org-areas.csv` | Codes for the areas above the units, such as each Deputy City Manager's |
| `codes.services.csv` | One code for each service, within its program |
| `codes.activities.csv` | One code for each activity, within its service, for the services that have two or more named activities in any year. AC000 marks rows where the City gives no activity |
| `codes.categories.csv` | One code for each of the City's categories, by side (revenues or expenses) |
| `codes.sub-categories.csv` | One code for each of the City's sub-categories |

## Names

| File | What it holds |
|---|---|
| `display-labels.csv` | How the dashboard shows a few of the City's labels, such as names with a stray "z" or "x" in front. The data files keep the labels as published |
| `category-names.2019-2026.csv` | The City's category names, and the years that use each. It's for planning, and no script reads it |
| `label-pairs.2022-2023.csv` | The commitment item labels of 2022 and 2023, matched to the ones used in other years. `ai-scripts/compare_rules.py` uses it |

## The dashboard's lenses and filters

| File | What it holds |
|---|---|
| `lenses.csv` | The four lenses: label, order, and the table that places each unit in the lens, if it needs one |
| `lens-levels.csv` | The levels of each lens, from the top down |
| `lens-groupings.csv` | The groupings that a lens offers. By functions has two: Budgetpedia's and the City's |
| `lens-grouping-levels.csv` | The levels of each grouping |
| `lens-notes.csv` | Notes shown with a lens |
| `program-organization.csv` | Places each program code, by year range, in the Organization lens: group, area and agency. It follows each year's summary table of net expenditures, with our own placements marked and explained |
| `organization-sources.csv` | The budget book, PDF pages and table that each year's placements follow |
| `program-functions.budgetpedia.csv` | Places each program code, whole, in one of the Budgetpedia groups of By functions, the same in every year |
| `service-functions.city.csv` | Places each service code in the City groups of By functions, which follow the main menu of toronto.ca |
| `service-functions.budgetpedia.csv` | Replaced by `program-functions.budgetpedia.csv`. It's kept only for outside readers |
| `filters.csv` | Filters that apply on top of any lens, such as tax-supported or rate-supported |
| `program-filters.csv` | Each program code's value for a filter, by year range |

## Comparing years

| File | What it holds |
|---|---|
| `trend-notes.csv` | Notes on years that can't be compared. Each is a break (shown when the two years fall on either side) or a period (shown when either year is in it). `measures` names the one measure that a note belongs to, and empty means all of them |
| `program-scope-changes.csv` | Services that moved between units |
| `program-book-net.csv` | The programs and years where "Taxes and general revenue" matches the net budget in the City's budget book, or differs only by the Toronto Community Housing subsidy. The dashboard says so only for those |

## The dashboard's property tax page

| File | What it holds |
|---|---|
| `support-parts.csv` | Sorts the rows of the corporate accounts into the page's 12 parts, and every other program's rows into its three figures. Every label is named, so that a new one stops the build |
| `support-successors.csv` | Gives a program found only in earlier years the group of the one that replaced it, for comparing two years |
| `support-notes.csv` | The page's notes on particular years |

## Staff

| File | What it holds |
|---|---|
| `staff-positions.names.csv` | Judgements about program names in the staff tables: other names for the same program, sentences that don't name theirs, and possible explanations of differences |
| `staff-positions.program-codes.csv` | Matches each row of the staff tables to a program code |
| `staff-positions.estimates.csv` | Our estimates of operating positions, with the method and basis of each, and the programs and years with no measure |
| `staffing-categories.csv` | Which of the City's categories are pay, recoveries from capital, or support, by year |
