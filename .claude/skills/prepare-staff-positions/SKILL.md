---
name: prepare-staff-positions
description: Turn one year of the City of Toronto's budget decisions, budget notes and budget book into a checked table of staff positions by program (data/summaries/{year}.staff-positions.csv), then into operating positions, pay per position and support per position (output/staffing.csv). Use when asked to add, prepare, check or correct a year's staff counts or staffing measures.
---

# Prepare a year's staff positions

Method: Henrik Bechmann. Status: written on 2026-12-23 from the work on 2019 to 2026 (cbrief-013, cbrief-015, pbrief-011, cbrief-042 and their reviews). Every year we have was used to write it, so it hasn't been used on a new year. The first will be 2027. See "How it was tested" at the end.

## What this produces

The City counts positions by program only, in documents that don't always agree. This skill gives each program one count of **operating positions** for the year, with its source, and says where the count is our estimate.

1. `data/summaries/{year}.staff-positions.csv`: what the City's documents say, one row for each sentence about positions. `scripts/export_staff_positions.py` writes it. It holds no estimates of ours except the budget book's total where no sentence gives one.
2. Rows for two mapping files, for Henrik to approve:
   - `mappings/staff-positions.program-codes.csv`: which program code each staff row belongs to
   - `mappings/staff-positions.estimates.csv`: each count we had to estimate, and each program with no usable count
3. `output/staffing.csv`: positions, pay and support by program and year. `scripts/export_staffing.py` writes it.

**Do `prepare-budget-year` for the year first.** Pay and support come from `output/{year}.normalized-budget.csv`.

## Terms

- **Operating positions:** the positions that the operating budget pays for, full-time or the equivalent. They may not be filled. Positions that work on capital projects are **capital positions**.
- **Split:** the number of operating and capital positions in a total.
- **Pay:** salaries and benefits in direct service costs, less the capital recoveries that pay for staff (step 7 says how much of them).
- **Support:** the rest of direct service costs. Outsourcing, grants, debt interest, offsets and internal charges are left out.
- **Row kinds** in the staff table: `total` (a sentence gives the program's count), `book only` (no sentence, so the budget book's total), `change` (a sentence adds or removes positions), `repeat` (the same positions said again) and `budget note` (a program's budget note gives the split). **Add up only `total` and `book only`.**

## Ground rules

- **A split is copied, never worked out, in the staff table.** A missing split isn't zero. Leave it blank and mark it `not stated`. Estimates go in the estimates file, never in the staff table.
- **Use the sources in this order** (Henrik, 2026-12-19):
  1. Council's agenda item on the budget. It usually gives the split.
  2. The program's budget note, where the item gives only a total, **or a split from before changes made in the same decision**. The approved version prints the split after the changes. This is still a City figure. Record the quote and page. Use staff's recommended version only if its total equals the budget book's, and say that it's staff's version.
  3. The budget book's table of positions, as an estimate, with a note.

  Don't ask the City for more. Estimate, and label the estimate.
- **Account for every mention** of positions in the agenda item, not only those that a pattern finds. The ones a pattern misses include programs named after the number, or only in a heading.
- **Every row has a quote, a file and a PDF page,** and the script checks that the words are on that page. Do the same for any document cited in a note.
- **When a document for one year is evidence about another,** say which years it covers, and that the rest is our reading.
- **When a note points to another row,** use the name that the row has in that table.
- Keep printed sums that don't add up as published, and flag them.
- Give every estimate a method, a basis in words, a source and a status. Say whether each statement is from the files or is our reading.
- Read PDFs with `osascript -l JavaScript ai-scripts/pdf_text.js` and page images with `ai-scripts/pdf_page_image.js`.

## Steps

### 1. Find the documents

- The agenda item: `data/budget agendas/{year}.Budget.*`. In 2019 there were also separate items for Water, Waste and Parking. From 2020 to 2022 the item doesn't give those three programs' positions. List the programs that the item leaves out, and look for them elsewhere.
- The program budget notes: `data/budget notes/{year}.*`. Check whether each is staff's version or the approved one: the approved one says "City Council approve", and staff's says "recommend".
- The budget book: find the table of positions by its title. Page numbers change every year.

**Ask which version is Council's.** In 2023 the item gave no counts, so they came from staff's notes. Every 2023 row says "recommended". If a year is like that, list what Council changed afterwards, and mark every row.

### 2. Tell the script about the year

`export_staff_positions.py` stops at anything it can't read or explain. That's how unread sentences are found. Add the year to `YEARS` in `scripts/export_dashboard.py`, then to these lists, reading each sentence as you go:

| List | What to give |
|---|---|
| `BOOK` | The table's PDF pages, the right edge of the approved column, where the labels end, the column's name and the printed totals. Check the column on the page image: the tables also have columns for last year, for proposed figures and for future years |
| `CHANGES` | Every sentence about a change, and whether it comes on top of the program's stated total |
| `LEFT_OUT` | Every other use of the words, with the reason it isn't a row |
| `BUDGET_NOTES` | A split from a program's budget note (step 4) |
| `CITED` | The evidence for explanations of differences (step 3) |

Judgements about names aren't in the script. They are rows in `mappings/staff-positions.names.csv`, each with a reason and a source, and the script stops at a row that Henrik hasn't approved:

| `kind` | What to give |
|---|---|
| `same program` | Another name for the same program, in the book or a sentence |
| `named by the text around it` | A sentence that doesn't name its program |
| `possible explanation`, `probable explanation` | Explanations of differences (step 3) |

Then run it for every year, not only the new one. A note can name "the nearest year with a split", so a new year can change an older year's notes. Compare the files before and after: only notes may change in the older years.

### 3. Compare each total with the budget book

For each program: the stated total, plus the changes that come on top of it, should give the book's total.

- **Before using a stated total, check whether the same decision also changes it.** Some totals include the changes and some don't, even in one document. The comparison with the book shows which.
- **Don't rely on "as amended by".** In 2020, at least eight totals say it and still leave the amendment out. The Ombudsman's total doesn't say it, and includes the change.
- A move between two services of the same program isn't a change in its total.
- The book's column of approved positions includes capital positions, whatever its heading says ("App'd Operating Budget" in 2019 to 2021).
- **Before calling a difference unexplained,** look at the program's own pages in the same book. They may print both figures.
- **When two printed totals disagree,** test each against the change printed beside it. The one that fits is the consistent one.
- **When the same number appears under two headings,** find an independent total before counting both. The 394 parking tag positions appear under the Parking Enforcement Unit and under Non-Program (as 397 there in 2020). The book counts them once.
- A difference that stays unexplained is reported with its size, never adjusted.

### 4. Look for missing splits

For each program with no split, **or with a split from before a change** (step 3):

1. Read its budget note for the year. In 2020 and 2021 the notes for Water, Solid Waste and the Parking Authority gave the split. The approved notes also print it after the changes for ten programs in 2020 and three in 2021.
2. Read next year's budget note, which can print this year's approved count. The 2023 TTC note gave 2022's operating positions, 13,841.
3. If neither gives it, estimate (step 6).

When the count comes from a note, the staff table has two rows: the program's `total` or `book only` row, which is added up, and a `budget note` row, which isn't. The note's total must be the budget book's. The program then needs no row in the estimates file, and `export_staffing.py` stops if it has both.

### 5. Match the rows to program codes

Every `total` and `book only` row needs one code from `mappings/codes.programs.csv`, or two joined by `+` where one count covers two programs (the TTC). Give the match as `exact`, `name of another year` or `rename`, with a reason.

**Compare what the count covers, not only the name.** A program can keep its name while a service moves in or out. If a unit isn't in the codes (apart from parking tags, which step 6 covers), or a match depends on a reorganization, stop and ask.

**Check that the count and the dollars cover the same services, in every year.** Council's decision, or the budget note, prints each program's budget by service beside its count. Compare the services and the gross total with the detailed budget's. Allow for the changes that the same decision makes. If they still differ, the count is on another structure:
- Find the program that has the rest, and test the two together.
- Next year's note may restate the count. Use a restated count only if the detailed budget's pay is on the restated structure too: compare the note's salaries with the detailed budget's.
- If only the two together fit, give one average for both, with the approved counts. If nothing fits, give no measure.
- Some of these tables are pictures, which a text search misses. Look at the page.

### 6. Settle the counts that don't fit

If the City states the operating count, after all changes, use it. It needs no row in the estimates file. An item that calls all of a program's positions "operating positions" states 0 capital positions.

Otherwise, take the first method that applies. The cases with no usable count come first, so that a general method doesn't reach them:

| Situation | Method name | Count used |
|---|---|---|
| The count covers only part of the program (City Council and the Mayor's Office appear to count only elected officials) | `count does not fit the dollars` | None. Give the reason |
| An outside authority, whose staff the City's pay doesn't cover (the TRCA) | `outside authority` | None |
| Positions inside a corporate account whose pay also holds other things (parking tag operations) | `corporate account` | The count is shown on a line of its own, with no figure per position, and stays out of every total |
| A count with no budget lines that year | `no budget lines` | None |
| One operating count for the TTC's two programs | `budget book's Wheel-Trans count` | The budget book's count for Wheel-Trans, and the rest of the TTC's operating count for the conventional service. Both are estimates, and each program has its own average pay. In 2019 the City gives both counts |
| The count and the dollars cover different services, and only two programs together fit | `measured together` | Council's counts, with one average for both |
| The stated split is from before changes in the same decision, or before Council's changes, and no approved note gives it after them | `book total less capital` | The book's total less the item's capital positions, including any among the changes |
| Only a total, and the program has capital positions in other years | `book total less capital share` | The book's total less the average capital share in the nearest years that state one |
| Only a total, and the nearest year with a split has no capital positions | `all operating` | The total after changes |
| Only a total, and no year has a split, but a City document or the lack of capital recoveries shows that all are operating | `all operating` | The total after changes. Name the evidence. The lack of recoveries alone is weak, so say so. For Police from 2021 it's the 2020 budget note (p. 5), which calls all its positions operating |

**The nearest year must be close to the same program.** If units moved between the two years, its share proves little. Say so, or give no count.

**Test every count against its pay.** Over about $250,000 or under about $50,000 per position is a sign that the count and the dollars cover different things. Find the reason or give no measure. Being inside that range proves nothing. Also compare each program with its own year before: a change of more than about 10% in pay per position needs a reason.

### 7. Take capital recoveries off pay

Before any trend in pay, take off what capital projects pay back for staff. Count only the recoveries in direct service costs. One of them, Shelter's $78.1 million in 2020, isn't for staff, and `prepare-budget-year` counts it as provincial support. In 2026 the City books that inside salaries. Before 2026 it is a separate revenue-like line, so the script takes it off at each program's 2026 share. For a new year, check how the City books it before running the script, and look for a new label.

Which of the City's categories are pay, capital recoveries or support is in `mappings/staffing-categories.csv`, by year. The script stops at a category that isn't listed, at a listed one with no rows, and at a row that Henrik hasn't approved.

The year must also be in `YEARS` in `scripts/export_dashboard.py`, the one list that every script uses (`scripts/README.md`, "Adding a year").

### 8. Check

- **Reconcile the year.** All `total` and `book only` rows, plus changes that come on top, less programs that aren't in the book, plus or minus the unexplained differences, equals the book's total. Print the line.
- **Read at least 10 rows against the page image,** including every flagged row and the largest programs.
- **Every program with pay** has a count, an estimate, or no count and a reason.
- **Add positions and dollars before dividing.** Never average the programs' averages. Leave a program with no count out of both.
- Recompute the whole City's positions, average pay and average support, and compare them with the year before. Report the share of positions that we estimated.
- Run both scripts twice. The files must be identical.
- Older years: no figure changed, or the brief says which and why.

### 9. Bring it to Henrik

Show, in this order: the matches that aren't exact; each estimate with its method, grouped, and the positions it covers; the programs with no measure; the unexplained differences; and the whole City beside the year before. Write the mapping rows with the status `proposed`, and don't put them in `output/` until Henrik approves. Approved rows read `approved (Henrik, {date}; proposed by {brief})`.

After approval, update `notes/known-data-problems.md`, the dashboard's About (its support weighting lists every year) and the notes in `mappings/` that name years.

## What the measures can and can't say

- They're for whole programs and groups of whole programs. The City gives no count for a service or an activity, so never divide one.
- They're **averages** from approved budgets, not anyone's pay and not actual staffing.
- They compare a program with itself over time better than with another program. Programs buy different things.
- A yearly change can come from the count or the dollars covering something new. Look before explaining it as a raise or a cut.
- Don't compare total operating positions between years without saying what share is estimated. Don't compare the City's stated splits without saying how many programs state one.

## Stop and ask when

- a name could match two codes, or none, or a match depends on a reorganization;
- an unexplained difference is over 1% of a program's positions, or over 50 positions;
- the agenda item gives no counts, or two City documents of equal standing disagree;
- an estimate needs a method that isn't in step 6;
- the City has changed how it books capital recoveries;
- an older year's figures would change.

## Not covered yet

- Vacancies, actual staffing and overtime.
- Positions by service, activity or union.
- Another city's documents. The order of the sources and the checks should carry over, but the script won't.
- Outside contractors' staff.

## How it was tested

On 2026-12-23 (cbrief-050) a fresh session followed it on 2020, for 18 program lines, by hand. It had only this skill, the City's PDFs for 2019 to 2021, the program codes and the dollars by program.

- **Every count it used equals the approved one,** including the eight programs whose totals change in the same decision, the TTC's split and the parking tags.
- **It found a mistake in our own work.** We had estimated operating positions that the approved budget notes print. The rules in the sources list and step 4 now say to look there.
- It also led to the order of the table in step 6, and the warnings in step 3.

Not tested: a year that nobody had read before, adding a year to the scripts, the whole-year checks in step 8, and the corrected wording.
