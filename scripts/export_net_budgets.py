"""Copy every line of the table of net expenditures in each year's budget book into one CSV.

    .venv/bin/python scripts/export_net_budgets.py            # read the books, check them, write the CSV
    .venv/bin/python scripts/export_net_budgets.py --check    # compare the CSV with the books, and write nothing

Reads   mappings/organization-sources.csv   each year's file and PDF pages
        data/budget books/{year}*.pdf       (not in git)
        data/summaries/2026.net.csv         to compare 2026 with
Writes  data/summaries/2019-2026.net-budgets.csv

Each row is a line, subtotal or total of the book's table, with the year's own budget in thousands of
dollars. Brackets become minus signs, and a line without a figure in that column stays blank. Labels are
as published. A total whose label wraps onto a second or third line of the page is one row. Headings
without figures, footnotes and page footers are left out, and listed when the script runs.

How it reads a page
  The column: on the row of headings that starts "(In $000's)", the year's own budget is under the second
  "Budget", in every book from 2019 to 2026. A figure belongs to the column whose right edge is nearest.
  The figures: the books of 2019 to 2023 split a figure at its commas, and set some commas low enough to
  look like a row of their own. The pieces are joined, and the result must be a well-formed number
  (4,645,212), or the script stops.
  The labels: a gap of 1 point or more is a space, and a number within 6 points of the words belongs to
  the label. LABEL_REPAIRS lists the only labels that need more.

Every subtotal and total is compared with its parts. The ones that differ by more than rounding were
looked up on the page and are listed in DOESNT_ADD_UP. They stay as printed, with a note. Any other
difference stops the script, and nothing is written. So does a change in the number of rows (ROWS).

ai-scripts/book_net_budgets.py shows the same reading, page by page. ai-scripts/check_all_money.mjs
(check 4) reads the CSV.
"""

import csv
import io
import re
import sys
from pathlib import Path

import pypdfium2 as pdfium

from export_dashboard import YEARS
from export_summaries import words  # (left, right, distance from top, text)

ROOT = Path(__file__).resolve().parent.parent
SOURCES = ROOT / "mappings/organization-sources.csv"
OUT = ROOT / "data/summaries/2019-2026.net-budgets.csv"
COLUMNS = ["year", "pdf_page", "row", "label", "kind", "net_budget", "note", "source_file"]

PIECE = re.compile(r"[(\-–]?[\d,.]*\d[\d,.]*%?\)?%?|[,\-–()]|n/a")
FIGURE = re.compile(r"\d{1,3}(,\d{3})*|\(\d{1,3}(,\d{3})*\)")
LOW_COMMA = re.compile(r"\d?,\d?")
FOOT = re.compile(r"Notes?:|\*+ ?\$|\d{4} City of Toronto Budget Summary|20262026 City")

# As read, and as printed. The books of 2022 and 2023 set the last 1 of 311 apart.
LABEL_REPAIRS = {(2022, "31 1 Toronto"): "311 Toronto", (2023, "31 1 Toronto"): "311 Toronto"}

# Labels that don't fit their column in the 2019 book. The rest of the words aren't on the page.
CUT_OFF = {
    (2019, "Sub-Total Infrastructure and Development Servic"),
    (2019, "Toronto Community Housing Corporation Subs"),
    (2019, "TOTAL - CITY OPERATIONS AND AGENC"),
    (2019, "Administrative Support Recoveries - Health & EM"),
    (2019, "TOTAL NON LEVY OPERATING"),
}

# The figure as printed, and what its parts add up to, where the two differ. Both are on p. 159 of the 2019 PDF:
# the first adds the special levies to the budget before assessment growth and tax increase, not to the total
# just above them, and the second includes those levies, which later books leave out of that line.
DOESNT_ADD_UP = {
    (2019, "TOTAL LEVY INCLUDING SCARBOROUGH SUBWAY EXTENSION LEVY"): (4397556, 4259819),
    (2019, "TOTAL LEVY AND NON-LEVY OPERATION BUDGET"): (4397556, 4312970),
}

# Rows in each book's table, and how many have no figure. A blank row that goes missing changes no sum, so
# these counts are the check on it. The review of cbrief-066 matched every row with the pages.
ROWS = {2019: (107, 6), 2020: (107, 6), 2021: (110, 6), 2022: (106, 1), 2023: (107, 1), 2024: (107, 4), 2025: (108, 4),
        2026: (114, 5)}


def stop(message):
    sys.exit(f"Stopped: {message}. Nothing was written.")


def text_rows(page):
    """The page's words in rows, top to bottom, each row left to right."""
    rows = []
    for word in sorted(words(page), key=lambda w: w[2]):
        if not rows or word[2] - rows[-1][0] > 3.5:
            rows.append([word[2], []])
        rows[-1][0] = word[2]
        rows[-1][1].append(word)
    joined = []
    for top, row in rows:
        if joined and top - joined[-1][0] < 6 and all(LOW_COMMA.fullmatch(w[3]) for w in row):
            joined[-1][1] += row  # commas set low, with the digit beside them
        else:
            joined.append([top, row])
    return [sorted(row) for _, row in joined]


def label_text(row):
    text = ""
    for i, word in enumerate(row):
        text += ("" if i == 0 or word[0] - row[i - 1][1] < 1 else " ") + word[3]
    return text


def figures(row):
    """The row's figures as [left, right, text], with the pieces of each joined."""
    cells = []
    for word in row:
        if cells and word[0] - cells[-1][1] < 9:
            cells[-1][1], cells[-1][2] = word[1], cells[-1][2] + word[3]
        else:
            cells.append([word[0], word[1], word[3]])
    return cells


def amount(cells, column, where):
    cell = min(cells, key=lambda c: abs(c[1] - column), default=None)
    if cell is None or abs(cell[1] - column) >= 30:
        return None
    if cell[2] in ("-", "–"):
        return 0
    if not FIGURE.fullmatch(cell[2]):
        stop(f"{where}: \"{cell[2]}\" isn't a well-formed figure")
    value = int(re.sub(r"\D", "", cell[2]))
    return -value if cell[2][0] == "(" else value


def read_table(pdf, pages, year):
    """The table's rows, and the texts left out as (PDF page, what it is, text)."""
    found, left_out, group = [], [], ""
    for number in pages:
        rows = text_rows(pdf[number - 1])
        start = next((i for i, r in enumerate(rows) if any(w[3] == "$000's)" for w in r)), None)
        if start is None:
            stop(f"{year}, PDF p. {number}: no row of headings with \"(In $000's)\"")
        head = rows[start]
        budgets = [w for w in head if w[3] == "Budget"]
        if len(budgets) < 2:
            stop(f"{year}, PDF p. {number}: expected two \"Budget\" headings, found {len(budgets)}")
        column, margin = budgets[1][1], head[0][0]
        waiting = None  # figures printed slightly above their label, in merged cells
        ended = False
        for row in rows[start + 1:]:
            end = len(row)
            while end and PIECE.fullmatch(row[end - 1][3]):
                end -= 1
            while 0 < end < len(row) and row[end][0] - row[end - 1][1] < 6:
                end += 1  # a number right after the words is part of the label: "(Note 1)", "No inc in 2021"
            label, cells = label_text(row[:end]), figures(row[end:])
            where = f"{year}, PDF p. {number}, {label or 'a row without a label'}"
            if ended or FOOT.match(label) or (not label and label_text(row) == str(number)):
                ended = True
                left_out.append((number, "footnote or footer", label_text(row)))
                continue
            if label and set(label.split()) <= {"Plan"}:
                left_out.append((number, "column heading", label))
                continue
            if not label:
                waiting = (row[0][2], cells)
                continue
            note = ""
            if waiting:
                if cells or row[0][2] - waiting[0] > 6:
                    stop(f"{where}: the row above it has figures and no label")
                cells, waiting = waiting[1], None
                note = "Merged cells in the book: the figure covers this line and the next"
            net = amount(cells, column, where)
            last = found[-1] if found else None
            if label.isupper() and not label.startswith(("TOTAL", "NON LEVY")):  # a total's label goes on
                if not last or last["kind"] != "total" or (cells and last["cells"]):
                    stop(f"{where}: expected the rest of a total's label")
                last["label"] += " " + label
                if cells:
                    last["net"], last["cells"] = net, True
                continue
            if not cells and row[0][0] - margin < 3 and not label.startswith("TOTAL"):
                left_out.append((number, "heading", label_text(row)))
                group = label
                continue
            label = LABEL_REPAIRS.get((year, label), label)
            kind = ("total" if label.startswith("TOTAL") else
                    "subtotal" if label.startswith("Sub-Total") or label.replace("-", " ") == group.replace("-", " ")
                    else "line")
            if (year, label) in CUT_OFF:
                note = "The label is cut off in the book"
            found.append({"pdf_page": number, "label": label, "kind": kind, "net": net, "note": note, "cells": bool(cells)})
        if waiting:
            stop(f"{year}, PDF p. {number}: figures without a label")
    for row in found:
        del row["cells"]
    return found, left_out


def tables(years=None):
    result = {}
    with open(SOURCES, newline="", encoding="utf-8") as f:
        for source in csv.DictReader(f):
            year = int(source["year"])
            if years and year not in years:
                continue
            path = ROOT / source["file"]
            if not path.exists():
                stop(f"{source['file']} isn't here. The PDFs aren't in git")
            first, last = (int(n) for n in source["pdf_pages"].split("-"))
            rows, left_out = read_table(pdfium.PdfDocument(path), range(first, last + 1), year)
            result[year] = {"file": source["file"], "rows": rows, "left_out": left_out}
    return result


def add_up(year, rows):
    """Compare every subtotal and total with its parts: [(row, what its parts are, their sum, number of parts)]."""
    checked, lines, subtotals, totals = [], [], [], {}
    for row in rows:
        label, net = row["label"], row["net"] or 0
        if row["kind"] == "line":
            lines.append(net)
            continue
        if row["kind"] == "subtotal":
            checked.append((row, "the lines above it", sum(lines), len(lines)))
            subtotals, lines = subtotals + [net], []
            continue
        name = ("both" if label.startswith("TOTAL - CITY OPERATIONS AND") else
                "operations" if label == "TOTAL - CITY OPERATIONS" else
                "agencies" if label == "TOTAL - AGENCIES" else
                "corporate" if label == "TOTAL - CORPORATE ACCOUNTS" else
                "before" if label.startswith("TOTAL LEVY OPERATING BUDGET BEFORE") else
                "levy" if label == "TOTAL LEVY OPERATING BUDGET" else
                "including" if label.startswith(("TOTAL LEVY INCLUDING", "TOTAL LEVY OPERATING BUDGET, INCL")) else
                "non levy" if label.startswith("TOTAL NON LEVY") else
                "everything" if label.startswith("TOTAL LEVY AND NON-LEVY") else None)
        if name is None or name in totals:
            stop(f"{year}: \"{label}\" isn't a total that this script knows")
        what, parts = {
            "operations": lambda: ("the subtotals above it", subtotals + lines),
            "agencies": lambda: ("the lines above it", lines),
            "both": lambda: ("the two totals above it", [totals["operations"], totals["agencies"]]),
            "corporate": lambda: ("the subtotals and lines above it", subtotals + lines),
            "before": lambda: ("the City operations, agencies and corporate accounts totals",
                               [totals["both"], totals["corporate"]]),
            "levy": lambda: ("the total and lines above it", [totals["before"]] + lines),
            "including": lambda: ("the total and lines above it", [totals.get("levy", totals["before"])] + lines),
            "non levy": lambda: ("the lines above it", lines),
            "everything": lambda: ("the levy budget before assessment growth and tax increase, and the non-levy budget",
                                   [totals["before"], totals["non levy"]]),
        }[name]()
        checked.append((row, what, sum(parts), len(parts)))
        totals[name], lines, subtotals = net, [], []
    missing = {"operations", "agencies", "both", "corporate", "before", "including", "non levy"} - set(totals)
    if missing or lines or subtotals:
        stop(f"{year}: missing totals {sorted(missing)}, or lines after the last one")
    return checked


def compare_2026(rows):
    """2026 must equal the file that export_summaries.py wrote, row by row."""
    with open(ROOT / "data/summaries/2026.net.csv", newline="", encoding="utf-8") as f:
        other = [(int(r["pdf_page"]), int(r["row"]), r["item"], r["kind"], r["2026_budget"]) for r in csv.DictReader(f)]
    ours = [(r["pdf_page"], i, r["label"], r["kind"], "" if r["net"] is None else str(r["net"]))
            for i, r in enumerate(rows, 1)]
    different = [(a, b) for a, b in zip(ours, other) if a != b]
    if len(ours) != len(other) or different:
        stop(f"2026 has {len(ours)} rows and 2026.net.csv has {len(other)}. Different: {different[:5]}")
    return len(ours)


def build(show=print):
    """The CSV's text, after every check."""
    books, out = tables(), io.StringIO()
    writer = csv.DictWriter(out, COLUMNS, lineterminator="\n")
    writer.writeheader()
    if sorted(books) != list(YEARS):
        stop(f"organization-sources.csv has the books of {', '.join(map(str, sorted(books)))}, but YEARS in export_dashboard.py is {YEARS[0]} to {YEARS[-1]}")
    unexpected, seen, labels = [], set(), {(y, r["label"]) for y, b in books.items() for r in b["rows"]}
    for year, book in books.items():
        checked, off = add_up(year, book["rows"]), []
        for row, what, parts, count in checked:
            net = row["net"] or 0
            if abs(parts - net) <= (count + 1) / 2:  # each part, and the total, is rounded by up to a half
                continue
            off.append(f"    {row['label']}: the book says {net:,}; {what} add up to {parts:,}")
            key = (year, row["label"])
            if DOESNT_ADD_UP.get(key) != (net, parts):
                unexpected.append(f"{year}, {row['label']}")
            seen.add(key)
            row["note"] = "; ".join(filter(None, [row["note"], f"As printed. In the book, {what} add up to {parts:,}"]))
        kinds = [r["kind"] for r in book["rows"]]
        blank = sum(r["net"] is None for r in book["rows"])
        if (len(kinds), blank) != ROWS.get(year):
            stop(f"{year}: {len(kinds)} rows, {blank} of them without a figure. ROWS says {ROWS.get(year)}")
        show(f"{year}: {kinds.count('line')} lines, {kinds.count('subtotal')} subtotals, {kinds.count('total')} totals; "
             f"{blank} without a figure. {len(checked) - len(off)} of {len(checked)} subtotals and totals add up")
        for text in off:
            show(text)
        headings = [t for _, what, t in book["left_out"] if what == "heading"]
        show(f"    Left out: {len(headings)} headings, and {len(book['left_out']) - len(headings)} footnotes, footers and column headings")
        for i, row in enumerate(book["rows"], 1):
            writer.writerow({"year": year, "pdf_page": row["pdf_page"], "row": i, "label": row["label"], "kind": row["kind"],
                             "net_budget": "" if row["net"] is None else row["net"], "note": row["note"],
                             "source_file": Path(book["file"]).name})
    if unexpected:
        stop("these don't add up, and aren't listed as known: " + "; ".join(unexpected))
    unused = (set(DOESNT_ADD_UP) - seen) | {k for k in CUT_OFF if k not in labels} | \
        {(y, printed) for (y, _), printed in LABEL_REPAIRS.items() if (y, printed) not in labels}
    if unused:
        stop(f"these are listed in the script but weren't found: {sorted(unused)}")
    show(f"2026: all {compare_2026(books[2026]['rows'])} rows equal data/summaries/2026.net.csv")
    return out.getvalue()


if __name__ == "__main__":
    if sys.argv[1:] not in ([], ["--check"]):
        sys.exit("Usage: export_net_budgets.py [--check]")
    text = build()
    name = OUT.relative_to(ROOT)
    if sys.argv[1:]:
        if not OUT.exists() or OUT.read_bytes() != text.encode():
            sys.exit(f"{name} isn't what the books give. Run this script without --check")
        print(f"{name} equals the books, all {text.count(chr(10)) - 1} rows")
    else:
        OUT.write_bytes(text.encode())
        print(f"Written: {name}, {text.count(chr(10)) - 1} rows")
