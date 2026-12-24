"""Show the table of net expenditures in each year's budget book: every label, with the year's own budget.

    .venv/bin/python ai-scripts/book_net_budgets.py            # all eight years, as a list
    .venv/bin/python ai-scripts/book_net_budgets.py 2022       # one year
    .venv/bin/python ai-scripts/book_net_budgets.py --json     # for another script

Reads   mappings/organization-sources.csv   each year's file and PDF pages
        data/budget books/{year}*.pdf       (not in git)

It writes nothing. Amounts are in thousands of dollars, as published. Brackets become minus signs.
A label without a figure in the year's column has none (null in the JSON).

How it finds the year's column: on the row of headings that starts "(In $000's)", the year's own
budget is under the second "Budget", in every book from 2019 to 2026. A figure belongs to the column
whose right edge is nearest. The books of 2019 to 2023 split each figure at its comma, so pieces
closer than 9 points are joined. Some labels lose a space where the book's letters touch
("Office ofthe Controller"), so compare labels by their letters and digits only.

ai-scripts/check_all_money.mjs (check 4) uses this.
"""

import csv
import json
import re
import sys
from pathlib import Path

import pypdfium2 as pdfium

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from export_summaries import words  # noqa: E402  (left, right, distance from top, text)

PIECE = re.compile(r"[(\-–]?[\d,.]*\d[\d,.]*%?\)?%?|[,\-–()]|n/a")


def text_rows(page):
    """The page's words in rows, top to bottom, each row left to right."""
    rows = []
    for word in sorted(words(page), key=lambda w: w[2]):
        if not rows or word[2] - rows[-1][0] > 3.5:
            rows.append([word[2], []])
        rows[-1][0] = word[2]
        rows[-1][1].append(word)
    return [sorted(row) for _, row in rows]


def table(pdf, pages, year):
    found = []
    for number in pages:
        rows = text_rows(pdf[number - 1])
        head = next((r for r in rows if any(w[3] == "$000's)" for w in r)), None)
        if head is None:
            sys.exit(f"{year}, PDF p. {number}: no row of headings with \"(In $000's)\"")
        budgets = [w for w in head if w[3] == "Budget"]
        if len(budgets) < 2:
            sys.exit(f"{year}, PDF p. {number}: expected two \"Budget\" headings, found {len(budgets)}")
        column = budgets[1][1]
        for row in rows:
            if row[0][2] <= head[0][2] + 2:
                continue
            end = len(row)
            while end and PIECE.fullmatch(row[end - 1][3]):
                end -= 1
            if not end:
                continue
            label = ""
            for i, word in enumerate(row[:end]):
                label += ("" if i == 0 or word[0] - row[i - 1][1] < 1.5 else " ") + word[3]
            cells = []  # [left, right, text]
            for word in row[end:]:
                if word[3] == ",":
                    continue
                if cells and word[0] - cells[-1][1] < 9:
                    cells[-1][1], cells[-1][2] = word[1], cells[-1][2] + word[3]
                else:
                    cells.append([word[0], word[1], word[3]])
            cell = min(cells, key=lambda c: abs(c[1] - column), default=None)
            net = None
            if cell and abs(cell[1] - column) < 30:
                text = cell[2]
                if "%" not in text and re.search(r"\d", text):
                    net = int(re.sub(r"\D", "", text)) * (-1 if text[0] in "(-–" else 1)
                elif text in ("-", "–"):
                    net = 0
            found.append({"pdf_page": number, "label": label, "net": net})
    return found


def tables(years=None):
    result = {}
    with open(ROOT / "mappings" / "organization-sources.csv", newline="", encoding="utf-8") as f:
        for source in csv.DictReader(f):
            year = int(source["year"])
            if years and year not in years:
                continue
            path = ROOT / source["file"]
            if not path.exists():
                sys.exit(f"{source['file']} isn't here. The PDFs aren't in git.")
            first, last = (int(n) for n in source["pdf_pages"].split("-"))
            result[year] = {"file": source["file"], "rows": table(pdfium.PdfDocument(path), range(first, last + 1), year)}
    return result


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if a != "--json"]
    found = tables({int(a) for a in args} or None)
    if "--json" in sys.argv:
        json.dump(found, sys.stdout)
    else:
        for year, book in found.items():
            print(f"{year}  {book['file']}")
            for row in book["rows"]:
                figure = "" if row["net"] is None else f"{row['net']:,}"
                print(f"  p.{row['pdf_page']}  {row['label'][:70]:70} {figure:>12}")
