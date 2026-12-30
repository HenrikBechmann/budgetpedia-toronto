"""Export the City's operating budget workbooks to one CSV per year in working/.

Labels and amounts are copied exactly as published, including spelling
variants, stray spaces and filler rows. Corrections belong in mappings/, never
here. The files in working/ are overwritten on every run, so don't edit them.

Usage: .venv/bin/python scripts/export_working.py
"""

import csv
import sys
from pathlib import Path

from openpyxl import load_workbook

from export_dashboard import YEARS

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "data" / "summary by category" / "source"
WORKING = ROOT / "working"

# The main sheet in each year's workbook. The other sheets are hidden extras.
SHEETS = {
    2019: "2019",
    2020: "open data",
    2021: "2021",
    2022: "Open Data",
    2023: "Open Data",
    2024: "Open Data",
    2025: "Open Data",
    2026: "Open Data",
}

SOURCE_HEADER = [
    "Program",
    "Service",
    "Activity",
    "Expense/Revenue",
    "Category Name",
    "Sub-Category Name",
    "Commitment item",
]  # followed by the amount, whose header is the year

OUTPUT_HEADER = [
    "year",
    "source_file",
    "source_sheet",
    "source_row",
    "program",
    "service",
    "activity",
    "expense_revenue",
    "category",
    "sub_category",
    "commitment_item",
    "amount",
]


def is_blank(value):
    return value is None or (isinstance(value, str) and not value.strip())


def find_workbook(year):
    matches = [p for p in SOURCE.glob(f"{year}.*.xlsx") if not p.name.startswith("~$")]
    if len(matches) != 1:
        sys.exit(f"{year}: expected one workbook in {SOURCE}, found {len(matches)}")
    return matches[0]


def read_rows(path, year):
    """Return (rows, blank row numbers), stopping on anything unexpected."""
    sheet_name = SHEETS[year]
    workbook = load_workbook(path, read_only=True, data_only=True)
    rows, blank = [], []
    for number, cells in enumerate(workbook[sheet_name].iter_rows(values_only=True), 1):
        cells = list(cells) + [None] * (8 - len(cells))
        main, extra = cells[:8], cells[8:]
        where = f"{path.name}, sheet {sheet_name!r}, row {number}"
        if not all(is_blank(value) for value in extra):
            sys.exit(f"{where}: unexpected data after column H")
        if number == 1:
            if [str(v) for v in main] != [*SOURCE_HEADER, str(year)]:
                sys.exit(f"{where}: unexpected header {main}")
            continue
        if all(is_blank(value) for value in main):
            blank.append(number)
            continue
        if any(value is None for value in main[:7]):
            sys.exit(f"{where}: missing label")
        if isinstance(main[7], bool) or not isinstance(main[7], (int, float)):
            sys.exit(f"{where}: amount is not a number: {main[7]!r}")
        rows.append([year, path.name, sheet_name, number, *main])
    workbook.close()
    return rows, blank


def main():
    # Read every year before writing, so a problem never leaves a partial update.
    results = {}
    if list(SHEETS) != list(YEARS):
        sys.exit(f"SHEETS has {', '.join(map(str, SHEETS))}, but YEARS in export_dashboard.py is {YEARS[0]} to {YEARS[-1]}. Nothing was written.")
    for year in SHEETS:
        path = find_workbook(year)
        results[year] = read_rows(path, year)

    WORKING.mkdir(exist_ok=True)
    print(f"{'year':<6}{'rows':>8}{'blank skipped':>15}{'expenses':>20}{'revenues':>20}")
    for year, (rows, blank) in results.items():
        target = WORKING / f"{year}.operating-budget.csv"
        with target.open("w", encoding="utf-8", newline="") as handle:
            writer = csv.writer(handle, lineterminator="\n")
            writer.writerow(OUTPUT_HEADER)
            writer.writerows(rows)
        totals = {
            side: sum(row[11] for row in rows if row[7] == side)
            for side in ("Expenses", "Revenues")
        }
        print(
            f"{year:<6}{len(rows):>8,}{len(blank):>15,}"
            f"{totals['Expenses']:>20,.2f}{totals['Revenues']:>20,.2f}"
        )


if __name__ == "__main__":
    main()
