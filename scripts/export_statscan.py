"""Copy Toronto's price index and population from Statistics Canada's tables into two small CSVs.

    .venv/bin/python scripts/export_statscan.py            # read the tables, check them, write the CSVs
    .venv/bin/python scripts/export_statscan.py --check    # compare the CSVs with the tables, and write nothing

Reads   data/statscan/{release date}.{table number}-eng.zip   the full tables, as downloaded
Writes  data/summaries/toronto.price-index.csv                annual all-items index, 2002 = 100
        data/summaries/toronto.population.csv                 July 1 estimates

The price index covers the Toronto census metropolitan area, because Statistics Canada has
none for the City alone. The population is the City's own. Before 2001 it comes from two older
tables, for the census division with the same area as today's City.

To update: download the new file from
https://www150.statcan.gc.ca/n1/tbl/csv/18100005-eng.zip (or 17100155-eng.zip), save it in
data/statscan/ with its release date in front, and change the file name, and the population
table's estimate status, below.
"""

import csv
import io
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "data" / "statscan"
OUT = ROOT / "data" / "summaries"

PRICES = "2026-01-19.18100005-eng.zip"
PRICE_AREA = "2011S0503535"  # Toronto census metropolitan area

# file, area code, area, first year, last year
POPULATION = [
    ("2017-10-19.17100033-eng.zip", "2011A00033520", "Metropolitan Toronto", 1976, 1985),
    ("2009-06-05.17100037-eng.zip", "2011A00033520", "Toronto census division", 1986, 2000),
    ("2026-01-14.17100155-eng.zip", "2021A00053520005", "City of Toronto", 2001, 2025),
]
# From each table's notes: first year, last year, how final the estimate is
STATUS = [
    (1976, 1995, "not stated"),
    (1996, 2000, "final intercensal"),
    (2001, 2020, "final intercensal"),
    (2021, 2021, "final postcensal"),
    (2022, 2024, "updated postcensal"),
    (2025, 2025, "preliminary postcensal"),
]
BREAKS = {
    1986: "Series break: the older table has 2,192.7 thousand for 1986",
    2001: "Series break: the older table has 2,592,460 for 2001",
}


def rows(name, area):
    """The table's rows for one area."""
    with zipfile.ZipFile(SOURCE / name) as archive:
        with archive.open(f"{name.split('.')[1].split('-')[0]}.csv") as file:
            for row in csv.DictReader(io.TextIOWrapper(file, "utf-8-sig")):
                if row["DGUID"] == area:
                    yield row


def by_year(found, first, last):
    """{year: row}, after checking that every year is there exactly once and has a value."""
    found = [r for r in found if first <= int(r["REF_DATE"]) <= last]
    years = [int(r["REF_DATE"]) for r in found]
    if sorted(years) != list(range(first, last + 1)) or not all(r["VALUE"] for r in found):
        raise SystemExit(f"Expected one value for each year from {first} to {last}, got {years}")
    return dict(sorted(zip(years, found)))


def write(name, header, lines, check):
    """Write one CSV, or with --check compare it. False if it isn't what the tables give."""
    out = io.StringIO()
    writer = csv.writer(out, lineterminator="\n")
    writer.writerow(header)
    writer.writerows(lines)
    data, years = out.getvalue().encode(), f"{len(lines)} years, {lines[0][0]} to {lines[-1][0]}"
    if not check:
        (OUT / name).write_bytes(data)
        print(f"{name}: {years}")
        return True
    same = (OUT / name).exists() and (OUT / name).read_bytes() == data
    print(f"{name} equals the tables: {years}" if same else f"{name} isn't what the tables give")
    return same


if sys.argv[1:] not in ([], ["--check"]):
    sys.exit("Usage: export_statscan.py [--check]")
check = bool(sys.argv[1:])
items = [r for r in rows(PRICES, PRICE_AREA) if r["Products and product groups"] == "All-items"]
index = by_year(items, 1971, int(PRICES[:4]) - 1)
prices = []
for year, row in index.items():
    if row["UOM"] != "2002=100":
        raise SystemExit(f"Unexpected base: {row['UOM']}")
    before = index.get(year - 1)
    change = f"{(float(row['VALUE']) / float(before['VALUE']) - 1) * 100:.1f}" if before else ""
    prices.append([year, row["VALUE"], change, "Toronto census metropolitan area", PRICES, row["VECTOR"]])

people = []
for name, code, area, first, last in POPULATION:
    for year, row in by_year(rows(name, code), first, last).items():
        scale = {"units": 1, "thousands": 1000}[row["SCALAR_FACTOR"].strip()]
        status = next(s for a, b, s in STATUS if a <= year <= b)
        people.append([year, round(float(row["VALUE"]) * scale), area, status, BREAKS.get(year, ""),
                       name, row["VECTOR"]])

same = [write("toronto.price-index.csv",
              ["year", "index_2002_100", "change_percent", "area", "source_file", "source_vector"], prices, check),
        write("toronto.population.csv",
              ["year", "population", "area", "estimate_status", "note", "source_file", "source_vector"], people, check)]
if not all(same):
    sys.exit("Look at the difference before running this script without --check, which writes over it")
