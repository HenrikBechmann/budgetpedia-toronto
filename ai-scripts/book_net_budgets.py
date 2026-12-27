"""Show the table of net expenditures in each year's budget book, as scripts/export_net_budgets.py reads it.

    .venv/bin/python ai-scripts/book_net_budgets.py              # all eight years, as a list
    .venv/bin/python ai-scripts/book_net_budgets.py 2022         # one year
    .venv/bin/python ai-scripts/book_net_budgets.py --left-out   # also the headings, footnotes and footers left out
    .venv/bin/python ai-scripts/book_net_budgets.py --json       # for another script

Reads   mappings/organization-sources.csv   each year's file and PDF pages
        data/budget books/{year}*.pdf       (not in git)

It writes nothing. Amounts are in thousands of dollars, as published. Use it to look at the PDFs' own
rows. For the figures alone, data/summaries/2019-2026.net-budgets.csv has the same rows and needs no PDFs.
"""

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))
from export_net_budgets import tables  # noqa: E402

if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if a not in ("--json", "--left-out")]
    found = tables({int(a) for a in args} or None)
    if "--json" in sys.argv:
        json.dump(found, sys.stdout)
        sys.exit()
    for year, book in found.items():
        print(f"{year}  {book['file']}")
        for row in book["rows"]:
            figure = "" if row["net"] is None else f"{row['net']:,}"
            print(f"  p.{row['pdf_page']}  {row['kind']:8}  {row['label'][:75]:75} {figure:>12}")
        if "--left-out" in sys.argv:
            for page, what, text in book["left_out"]:
                print(f"  p.{page}  left out ({what}): {text}")
