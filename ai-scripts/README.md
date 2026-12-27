# AI scripts

Small tools Claude uses for looking things up and checking work. They only read files and print results. The pipeline that produces the data is in `scripts/` and doesn't depend on anything here.

| Script | What it does |
|---|---|
| `pdf_text.js` | Shows or searches the text of a PDF, by PDF page number. Needs macOS, but not poppler. |
| `check_rows.py` | Compares every row in `working/` and `output/` with the City's workbooks. |
| `check_page.py` | Checks a yearly page in `docs/`: quotes, figures, row numbers, City labels, page references and links, against `working/`, `output/` and the cited PDF pages. Lists what failed and what it couldn't check. Needs macOS. |
| `compare_rules.py` | Shows each of a year's rules beside the same rule in an approved year: rows, dollars, and large moves. Checks the rules against their own expected figures, and lists labels found in only one of the years. |
| `check_drive_sources.py` | Lists source files in `data/` that aren't in the public Drive folder yet, and the reverse. Compares names only. Needs the internet. |
| `check_codes.py` | Checks that every row of `working/` and `output/` gets exactly one code at a level (service, activity, category or sub-category), in every year, and that rows and dollars by code add up to the year's totals. At the activity level it checks only the services with two or more named activities, service by service, and prints the rows it leaves out. Reads proposed codes too, unless given `--approved-only`. `--by-code` prints rows and dollars by code and year. `--jumps` lists codes whose amount changes by more than 25% and $1 million, and by 25 points more than their unit's. Those may have changed scope. |
| `book_net_budgets.py` | Shows the table of net expenditures in each year's budget book, 2019 to 2026: every label with the year's own budget, in thousands of dollars, and its PDF page. Needs the budget books, which aren't in git. |
| `check_all_money.mjs` | Checks the dashboard's two measures of all the money, "Where all the money comes from" and "Where all the money goes" (cbrief-055). It runs the dashboard's own arithmetic on its data files, and compares the results with `output/`, the file of remainders in `notes/`, the mock-up and the budget books. It also tests every row of `mappings/program-book-net.csv`. Needs Node 24. |
| `check_staffing.mjs` | Checks the dashboard's staffing for groups of programs, the list under the staffing figures, and the notes on services that moved between programs (cbrief-058). It runs the dashboard's own arithmetic on its data files, and compares the results with `output/staffing.csv`, the mapping files and the all-years table. `--list` names the City groups that show only their whole programs. Needs Node 24. |
| `check_support.mjs` | Checks the dashboard's property tax page (cbrief-060). It runs the page's own arithmetic on `support.json` for every year, every pair of years and all three kinds of dollars: that every table adds up, that the words match the figures, that each program's need is the dashboard's remainder, and that the notes, the address and the download are right. `--notes` lists the notes shown for each year and pair. It doesn't check `support.json` against `output/`. Needs Node 24. |
| `check_trend.mjs` | Checks the dashboard's trends of amounts, broken down by any lens (cbrief-065). It runs the dashboard's own arithmetic on its data files: that the lines add up to the total, that Trend and One panel agree, that the notes belong to the selection, and that only lenses that split nothing are greyed out. It also compares Outsourcing by program with `output/`. The usual run takes each unit in one of its years, and a sample of the rows below activities. `--part 1/5` to `--part 5/5` split it up, `--years` takes every year, and `--old DIR` compares with a copy of the code from before cbrief-065. Needs Node 24. |
| `compare_versions/` | Compares two builds of the dashboard in a headless browser: the same views in both, with their text, tables, downloads and charts. `serve.py` serves the two builds, `views.mjs` lists the selections, `gen.cjs` saves both versions of each view, and `cmp.cjs` shows what differs. Needs Node 24 and Playwright. Written during cbrief-058, and first run from start to finish in cbrief-060. Before using it, add the new version's number to the pattern in `cmp.cjs`. |
| `session_usage.py` | Shows the tokens and working time of Claude sessions on this project, from the logs on this computer. |

How to run each one is at the top of its file.

- Add a script here when a second session would want it. One-off scripts stay in the session's scratch folder.
- Reviewers should still write their own code to recompute totals. A shared script can share a mistake.
