"""Copy the summary tables from a year's budget book into CSVs.

    .venv/bin/python scripts/export_summaries.py 2026

Reads   data/budget books/{year}*.pdf     Appendices 1.1.1 (net), 1.1.2 (gross expenditures)
                                          and 1.1.3 (revenues)
Writes  data/summaries/{year}.net.csv
        data/summaries/{year}.expenditures.csv
        data/summaries/{year}.revenues.csv

Labels and figures are as published, in thousands of dollars. Brackets become
minus signs, blank cells stay blank. If the table doesn't add up, or doesn't match
the year's workbook, the script stops and writes nothing.
"""

import csv
import re
import sys
from collections import defaultdict
from pathlib import Path

import pypdfium2 as pdfium

ROOT = Path(__file__).resolve().parent.parent
TABLES = {"net": "Appendix 1.1.1", "expenditures": "Appendix 1.1.2", "revenues": "Appendix 1.1.3"}
CELL = re.compile(r"\(?-?[\d,]+(\.\d+)?%?\)?%?|n/a")


def words(page):
    """The page's words as (left, right, distance from top, text)."""
    text, height, found, current = page.get_textpage(), page.get_height(), [], None
    for i in range(text.count_chars()):
        char = text.get_text_range(i, 1)
        left, bottom, right, top = text.get_charbox(i)
        middle = height - (top + bottom) / 2
        if not char.strip() or right <= left:
            current = None
            continue
        if current and abs(text_line(current) - middle) < 4 and -1 < left - current[1] < 3:
            current[1], current[3] = right, current[3] + char
            current[4].append(middle)
        else:
            current = [left, right, middle, char, [middle]]
            found.append(current)
    return [(w[0], w[1], sorted(w[4])[len(w[4]) // 2], w[3]) for w in found]


def text_line(word):
    return sorted(word[4])[len(word[4]) // 2]


def lines(page):
    """Rows of the table as (label, {column number: cell text}), top to bottom."""
    found = words(page)
    head = next(w for w in found if w[3] == "Projection")
    foot = max((w[2] for w in found if w[3] == "Return"), default=page.get_height())
    body = [w for w in found if head[2] + 4 < w[2] < foot - 4]
    cells = [w for w in body if w[0] > head[0] - 60 and CELL.fullmatch(w[3])]
    edges = []  # right edge of each of the 7 columns
    for right in sorted(w[1] for w in cells):
        if not edges or right - edges[-1][-1] > 12:
            edges.append([])
        edges[-1].append(right)
    if len(edges) != 7:
        sys.exit(f"Stopped: expected 7 columns of figures, found {len(edges)}. Nothing was written.")
    rows = []
    for word in sorted(body, key=lambda w: w[2]):
        if not rows or word[2] - rows[-1][0] > 2:
            rows.append([word[2], [], {}])
        if word in cells:
            column = min(range(7), key=lambda i: abs(edges[i][0] - word[1]))
            rows[-1][2][column] = word[3]
        else:
            rows[-1][1].append(word)
    rows = [[" ".join(w[3] for w in sorted(label)), figures] for _, label, figures in rows]
    for above, below in zip(rows, rows[1:]):
        if not above[0] and not below[1]:  # figures printed slightly above their label
            below[1] = above[1]
            above[1] = None
    return [tuple(row) for row in rows if row[1] is not None]


def number(cell):
    if cell in ("", "n/a"):
        return cell
    value = float(re.sub(r"[(),%-]", "", cell))
    value = -value if cell[0] in "(-" and value else value
    return value if "%" in cell else int(value)


def table(pdf, pages, year):
    names = [f"{year - 1}_budget", f"{year - 1}_projection", f"{year}_budget",
             f"{year + 1}_plan", f"{year + 2}_plan", "change", "change_percent"]
    rows, section, group = [], "", ""
    for n in pages:
        started = ""  # the first line of a label that wraps
        for label, figures in lines(pdf[n - 1]):
            if label.startswith("Notes:"):
                break
            if not label:  # a merged cell covering two lines of the table
                for column, cell in figures.items():
                    rows[-1][names[column]] = number(cell)
                continue
            if not figures and label.startswith("TOTAL"):
                started = label + " "
                continue
            if not figures:
                if section == "Corporate Accounts" and not label.isupper():
                    group = label
                else:
                    section, group = label, ""
                continue
            label, started = started + label, ""
            same = lambda a, b: a.replace("-", " ") == b.replace("-", " ")
            kind = ("total" if label.startswith("TOTAL") else
                    "subtotal" if label.startswith("Sub-Total") or same(label, group) else "line")
            rows.append({"year": year, "pdf_page": n, "row": len(rows) + 1, "section": section,
                         "group": group, "item": label, "kind": kind,
                         **{name: number(figures.get(i, "")) for i, name in enumerate(names)}, "note": ""})
            if kind == "subtotal":
                group = ""
            if kind == "total" or label.startswith("Sub-Total"):
                section = ""
    for row in rows:
        before, now, change = row[names[0]], row[names[2]], row["change"]
        if row["item"].startswith("City Building Fund"):
            row["note"] = ("Merged cells in the book: from the year's budget on, "
                           "the figures cover this line and the next")
        elif before != "" and now != "" and (change != "" or row["change_percent"] not in ("", "n/a")):
            if abs(now - before - (change or 0)) > 2:
                row["note"] = f"Printed change doesn't match the budgets on this line, which differ by {now - before:,}"
    return rows, names


def check(tables, names, year):
    """Problems found: totals that don't add up, or differences from the workbook."""
    problems = []

    def value(row, name):
        if name == "change" and row["note"].startswith("Printed change"):
            return row[names[2]] - row[names[0]]  # so one misprint doesn't hide others
        return row[name] or 0

    for table_name, rows in tables.items():
        for name in names[:6]:
            since, groups = [], []
            for row in rows:
                if row["kind"] == "line":
                    since.append(value(row, name))
                elif row["kind"] == "subtotal":
                    if abs(sum(since) - value(row, name)) > max(2, len(since) / 2):
                        problems.append(f"{table_name}, {row['item']}, {name}: "
                                        f"lines add to {sum(since):,}, book says {value(row, name):,}")
                    groups.append(value(row, name))
                    since = []
                elif row["item"] in ("TOTAL - CITY OPERATIONS", "TOTAL - AGENCIES",
                                     "TOTAL - CORPORATE ACCOUNTS", "TOTAL NON LEVY OPERATING BUDGET"):
                    if abs(sum(since + groups) - value(row, name)) > max(2, len(since + groups) / 2):
                        problems.append(f"{table_name}, {row['item']}, {name}: "
                                        f"parts add to {sum(since + groups):,}, book says {value(row, name):,}")
                    since, groups = [], []
                else:
                    since, groups = [], []

    # The closing totals
    for table_name, rows in tables.items():
        total = {r["item"].rstrip("*"): r for r in rows if r["kind"] == "total"}
        find = lambda start: next((r for item, r in total.items() if item.startswith(start)), None)
        levy = find("TOTAL LEVY OPERATING BUDGET")
        non_levy, both = find("TOTAL NON LEVY"), find("TOTAL LEVY AND NON")
        parts = [r for item, r in total.items() if item.startswith("TOTAL - ") and not item.endswith("AND AGENCIES")]
        for name in names[:6]:
            sums = [(levy, parts)] + ([(both, [levy, non_levy])] if both else [])
            for whole, pieces in sums:
                if abs(sum(value(p, name) for p in pieces) - value(whole, name)) > 2:
                    problems.append(f"{table_name}, {whole['item']}, {name}: parts don't add up")

    # Net must equal gross less revenues, line by line
    key = lambda r: (r["section"], r["group"].replace("-", " "), r["item"].replace("-", " "))
    by_key = {t: {key(r): r for r in rows if r["kind"] != "total" and not r["note"]} for t, rows in tables.items()}
    paired = 0
    for k, net in by_key["net"].items():
        gross, revenue = by_key["expenditures"].get(k), by_key["revenues"].get(k)
        if not gross or not revenue:
            continue
        paired += 1
        for name in names[:5]:
            if abs(value(gross, name) - value(revenue, name) - value(net, name)) > 2:
                problems.append(f"{net['item']}, {name}: gross less revenues doesn't equal net")

    # The year's budget must match the workbook, program by program
    workbook = defaultdict(float)
    with open(ROOT / f"working/{year}.operating-budget.csv", encoding="utf-8", newline="") as f:
        for r in csv.DictReader(f):
            workbook[r["program"].strip(), r["expense_revenue"]] += float(r["amount"]) / 1000
    matched, unmatched = 0, []
    programs = {p for p, _ in workbook}
    for table_name, side, sign in (("expenditures", "Expenses", 1), ("revenues", "Revenues", -1)):
        for row in tables[table_name]:
            if row["item"] in programs and row["kind"] != "total":
                matched += 1
                if abs(value(row, names[2]) - sign * workbook[row["item"], side]) > 1:
                    unmatched.append(f"{table_name}, {row['item']}: book {value(row, names[2]):,}, "
                                     f"workbook {sign * workbook[row['item'], side]:,.0f}")
    print(f"  {paired} lines: net compared with gross less revenues")
    print(f"  {matched} program figures compared with the workbook")
    return problems + unmatched


def main(year):
    path = next((ROOT / "data/budget books").glob(f"{year}*.pdf"))
    pdf = pdfium.PdfDocument(path)
    headings = {}
    for n in range(1, len(pdf) + 1):
        for match in re.findall(r"Appendix 1\.1\.[123]\b", pdf[n - 1].get_textpage().get_text_range()):
            headings.setdefault(match, []).append(n)
    print(f"{path.name}: {headings}")
    tables = {}
    for name, heading in TABLES.items():
        tables[name], columns = table(pdf, headings[heading], year)
        print(f"  {name}: {len(tables[name])} rows")
    problems = check(tables, columns, year)
    if problems:
        sys.exit("\n".join(problems) + f"\nStopped: {len(problems)} problem(s). Nothing was written.")
    out = ROOT / "data/summaries"
    out.mkdir(exist_ok=True)
    for name, rows in tables.items():
        with open(out / f"{year}.{name}.csv", "w", encoding="utf-8", newline="") as f:
            writer = csv.DictWriter(f, list(rows[0]) + ["source_file"], lineterminator="\n")
            writer.writeheader()
            writer.writerows(r | {"source_file": path.name} for r in rows)
    print(f"  Everything adds up. Written to {out.relative_to(ROOT)}/")


if __name__ == "__main__":
    if len(sys.argv) != 2 or not sys.argv[1].isdigit():
        sys.exit("Usage: export_summaries.py YEAR")
    main(int(sys.argv[1]))
