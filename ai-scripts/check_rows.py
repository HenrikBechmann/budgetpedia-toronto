"""Compare every row of working/ and output/ with the City's workbooks.

    .venv/bin/python ai-scripts/check_rows.py            all years
    .venv/bin/python ai-scripts/check_rows.py 2026       one or more years

Checks all seven labels, the amount, the source columns, and that no row is
missing, added or repeated. The amounts in output/ are rounded to the cent, so
they are compared to the cent; working/ must match the workbook exactly. Reads
the workbook's raw XML instead of using the pipeline's own reader, so a mistake
there can't hide itself. Changes nothing.
Filler rows (every label 0 or empty, amount zero; 2021 has thousands) belong in
working/ but not in output/, so they aren't counted as missing there.
Exits with an error if anything differs.
"""

import csv
import re
import sys
import xml.etree.ElementTree as ET
from concurrent.futures import ProcessPoolExecutor
from decimal import ROUND_HALF_UP, Decimal
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from export_dashboard import YEARS  # noqa: E402

MAIN = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
REL = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
LABELS = ["program", "service", "activity", "expense_revenue",
          "category", "sub_category", "commitment_item"]


def workbook_rows(path, year):
    """The main sheet's name and its rows, as {row number: {column letter: text}}."""
    book = ZipFile(path)
    xml = lambda name: ET.fromstring(book.read(name))
    joined = lambda node: "".join(t.text or "" for t in node.iter(MAIN + "t"))
    strings = [joined(item) for item in xml("xl/sharedStrings.xml")]
    targets = {r.get("Id"): r.get("Target") for r in xml("xl/_rels/workbook.xml.rels")}
    sheet = next(s for s in xml("xl/workbook.xml").find(MAIN + "sheets")
                 if s.get("name").lower() in ("open data", year))
    target = targets[sheet.get(REL + "id")].lstrip("/")
    rows = {}
    for row in xml(target if target.startswith("xl/") else "xl/" + target).iter(MAIN + "row"):
        cells = {}
        for cell in row.iter(MAIN + "c"):
            column, value = re.match("[A-Z]+", cell.get("r")).group(), cell.find(MAIN + "v")
            if cell.get("t") == "inlineStr":
                cells[column] = joined(cell)
            elif value is not None and value.text is not None:
                cells[column] = strings[int(value.text)] if cell.get("t") == "s" else value.text
        if any(cells.get(c, "").strip() for c in "ABCDEFGH"):
            rows[int(row.get("r"))] = cells
    del rows[1]  # the header
    return sheet.get("name"), rows


def check(year):
    path = next((ROOT / "data/summary by category/source").glob(f"{year}*.xlsx"))
    sheet, original = workbook_rows(path, year)
    fillers = {n for n, cells in original.items()
               if all(cells.get(c, "") in ("", "0") for c in "ABCDEFG") and float(cells.get("H") or 0) == 0}
    results = []
    for file in (ROOT / f"working/{year}.operating-budget.csv",
                 ROOT / f"output/{year}.normalized-budget.csv"):
        if not file.exists():
            continue
        with open(file, encoding="utf-8", newline="") as f:
            rows = [r for r in csv.DictReader(f) if r.get("row_kind", "published") == "published"]
        numbers = [int(r["source_row"]) for r in rows]
        left_out = fillers if file.parent.name == "output" else set()
        different = [n for n, r in zip(numbers, rows) if n in original and not (
            [r[c] for c in LABELS] == [original[n].get(c, "") for c in "ABCDEFG"]
            and (float(r["amount"]) == float(original[n]["H"]) if file.parent.name == "working"
                 else Decimal(r["amount"]) == Decimal(original[n]["H"]).quantize(Decimal("0.01"), ROUND_HALF_UP))
            and (r["year"], r["source_file"], r["source_sheet"]) == (year, path.name, sheet))]
        problems = {"missing": sorted(set(original) - left_out - set(numbers)),
                    "added": sorted(set(numbers) - (set(original) - left_out)),
                    "repeated": sorted({n for n in numbers if numbers.count(n) > 1})
                    if len(set(numbers)) < len(numbers) else [],
                    "different": different}
        passed = not any(problems.values())
        detail = "" if passed else "  " + "; ".join(
            f"{len(v)} {k} (rows {', '.join(map(str, v[:5]))})" for k, v in problems.items() if v)
        results.append((passed, f"{'ok  ' if passed else 'FAIL'}  {file.relative_to(ROOT)}: "
                                f"{len(rows):,} of {len(original) - len(left_out):,} rows"
                                + (f" ({len(left_out):,} fillers left out)" if left_out else "") + detail))
    return results


if __name__ == "__main__":
    years = sys.argv[1:] or [str(y) for y in YEARS]
    with ProcessPoolExecutor(4) as pool:
        results = [r for group in pool.map(check, years) for r in group]
    print("\n".join(line for _, line in results))
    sys.exit(0 if all(passed for passed, _ in results) else 1)
