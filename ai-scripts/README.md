# AI scripts

Small tools Claude uses for looking things up and checking work. They only read files and print results. The pipeline that produces the data is in `scripts/` and doesn't depend on anything here.

| Script | What it does |
|---|---|
| `pdf_text.js` | Shows or searches the text of a PDF, by PDF page number. Needs macOS, but not poppler. |
| `check_rows.py` | Compares every row in `working/` and `output/` with the City's workbooks. |
| `check_page.py` | Checks a yearly page in `docs/`: quotes, figures, row numbers, City labels, page references and links, against `working/`, `output/` and the cited PDF pages. Lists what failed and what it couldn't check. Needs macOS. |
| `compare_rules.py` | Shows each of a year's rules beside the same rule in an approved year: rows, dollars, and large moves. Checks the rules against their own expected figures, and lists labels found in only one of the years. |
| `check_drive_sources.py` | Lists source files in `data/` that aren't in the public Drive folder yet, and the reverse. Compares names only. Needs the internet. |
| `session_usage.py` | Shows the tokens and working time of Claude sessions on this project, from the logs on this computer. |

How to run each one is at the top of its file.

- Add a script here when a second session would want it. One-off scripts stay in the session's scratch folder.
- Reviewers should still write their own code to recompute totals. A shared script can share a mistake.
