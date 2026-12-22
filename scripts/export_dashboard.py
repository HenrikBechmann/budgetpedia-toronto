"""Write the dashboard's data, from output/ and data/summaries/.

Reads output/{year}.normalized-budget.csv and output/{year}.statement.csv for
2019 to 2026, data/summaries/toronto.price-index.csv and toronto.population.csv,
data/products/revisions.csv, and the links on the front page.

Writes into web/dashboard/public/data/:
- year-{year}.json: every row of the year, with its labels stored once in lists
  and the rows as lists of numbers. Nothing is added up or dropped.
- common.json: the statement lines for every year, the price index and
  population, the latest revision and the links for each year, and the display
  labels from mappings/display-labels.csv.

The year files keep the City's labels as published. mappings/display-labels.csv
says how the dashboard shows a few of them, such as names with a stray "z" or "x"
in front. Checks, and stops on failure: every label in that table is in the
years it names; no other label starts with a stray prefix; and no display label
is the same as another label of the same column and year, which would merge them.

Checks, and stops on failure: each year's rows add up to every line of its
statement, to the cent, and the row count equals the file's. First it runs
scripts/check_organization.py on the program codes and the Organization lens
mappings, which the dashboard doesn't read yet.

Estimates, labelled as such in common.json:
- The 2026 price index isn't published: 2% over 2025, as on the front page.
- The 2026 population isn't published: the 2025 figure is used.
"""
import csv
import json
import sys
import re
from collections import defaultdict
from decimal import Decimal as D
from pathlib import Path

repo = Path(__file__).resolve().parent.parent
OUT = repo / "web/dashboard/public/data"
YEARS = range(2019, 2027)
GROWTH_2026 = D("1.02")

# Notes shown beside trends, where a line changes between years for reasons that aren't
# the budget's. Each comes from a published page. Henrik approves the wording.
TREND_NOTES = [
    {"years": [2019, 2020], "lines": ["Internal charges"],
     "text": "In 2020 the City stopped charging between most of its tax-supported divisions, so internal charges are much larger in 2019. This doesn't change the surplus.",
     "source": "docs/2019-budget-restated.md"},
    {"years": [2023, 2024], "lines": ["To capital", "Contributions to reserves"],
     "text": "In 2023 the City labels almost all of its capital from current as a contribution to capital, and from 2024 on as a contribution to reserve funds. Add the capital and reserve lines together before comparing.",
     "source": "docs/2023-budget-restated.md"},
    {"years": [2021, 2022, 2023], "lines": ["Expected COVID-19 support"],
     "text": "From 2021 to 2023 the approved budgets count on COVID-19 support that the City expected from the federal and provincial governments. It is revenue, on a line of its own.",
     "source": "docs/2021-budget-restated.md"},
]

read = lambda p: csv.DictReader(open(repo / p, encoding="utf-8-sig"))

# The columns kept for each row. Those with labels are stored once per year in "labels".
LABELLED = ["source_file", "source_sheet", "program", "service", "activity", "category", "sub_category",
            "commitment_item", "type", "line", "adj_category", "flag", "row_kind", "entry_id"]
COLUMNS = LABELLED + ["source_row", "is_offset", "amount"]


STRAY_PREFIX = re.compile(r"^[xz](?=[A-Z])")


def display_labels():
    """The table of display labels: {column: {published label: display label}}, and its years."""
    table, years = defaultdict(dict), {}
    for r in read("mappings/display-labels.csv"):
        if not r["status"].startswith("approved"):
            continue
        table[r["column"]][r["published_label"]] = r["display_label"]
        years[r["column"], r["published_label"]] = {int(y) for y in r["years"].split(";")}
    return table, years


def check_display(y, labels, table, years):
    """Stops if the table doesn't fit this year's labels. Returns how many labels it changes."""
    used = 0
    for c, d in labels.items():
        present = set(d)
        for v in present:
            if STRAY_PREFIX.match(v.strip()) and v not in table.get(c, {}):
                raise SystemExit(f"{y}: {c} {v!r} starts with a stray prefix and isn't in mappings/display-labels.csv")
        for v, shown in table.get(c, {}).items():
            if (y in years[c, v]) != (v in present):
                raise SystemExit(f"{y}: {c} {v!r} is {'missing' if v not in present else 'present'}, "
                                 f"but mappings/display-labels.csv says {sorted(years[c, v])}")
            if v in present:
                used += 1
                if shown in present:
                    raise SystemExit(f"{y}: {c} {shown!r} is already a label, so showing {v!r} as it would merge them")
    return used


def line_of(r):
    """The statement line a row belongs to: its group, or for transfers its category."""
    return r["group"] if r["adj_type"] in ("revenue", "expense") else r["adj_category"]


def export_year(y, table, years):
    rows = list(read(f"output/{y}.normalized-budget.csv"))
    labels = {c: {} for c in LABELLED}
    out = []
    sums = defaultdict(D)
    for r in rows:
        v = dict(r, type=r["adj_type"], line=line_of(r))
        rec = []
        for c in LABELLED:
            d = labels[c]
            rec.append(d.setdefault(v[c], len(d)))
        a = D(r["amount"])
        rec += [int(r["source_row"]) if r["source_row"] else 0, 1 if r["is_offset"] == "yes" else 0, float(a)]
        out.append(rec)
        sums[v["type"], v["line"]] += a
        sums[v["type"], ""] += a

    # Check against the statement
    st = list(read(f"output/{y}.statement.csv"))
    produced = st[0]["produced_on"]
    want = {}
    for s in st:
        if s["section"] == "Operating" and s["item"] in ("Revenues", "Expenses"):
            want["revenue" if s["item"] == "Revenues" else "expense", s["group"]] = D(s["amount"])
        elif s["section"] == "Internal transfers" and s["item"] not in ("Net reserves", "Net internal transfers"):
            want["transfer", s["item"]] = D(s["amount"])
        if s["item"] == "Operating surplus":
            if abs(sums["revenue", ""] + sums["expense", ""] - D(s["amount"])) > D("0.01"):
                raise SystemExit(f"{y}: the operating surplus doesn't match the statement")
    problems = [(k, sums[k], v) for k, v in want.items() if abs(sums[k] - v) > D("0.01")]
    problems += [(k, v, None) for k, v in sums.items() if k[1] and k not in want and v != 0]
    if problems:
        raise SystemExit(f"{y}: the rows don't add up to the statement: {problems}")
    if len(out) != len(rows):
        raise SystemExit(f"{y}: row count changed")

    changed = check_display(y, labels, table, years)
    data = {"year": y, "produced_on": produced, "columns": COLUMNS,
            "labels": {c: list(d) for c, d in labels.items()}, "rows": out}
    (OUT / f"year-{y}.json").write_text(json.dumps(data, separators=(",", ":"), ensure_ascii=False))
    return len(out), sums, st, changed


def front_page_links():
    """The explanation page, Google Sheet and .ods links for each year, from the front page."""
    html = (repo / "web/public/index.html").read_text()
    links = {}
    for m in re.finditer(r'<tr><th scope="row">(\d{4})</th>\s*<td><a href="([^"]+)"[^>]*>Read</a></td>\s*'
                         r'<td><a href="([^"]+)"[^>]*>Google Sheet</a></td>\s*<td><a href="([^"]+)"', html):
        links[int(m[1])] = {"explanation": m[2], "sheet": m[3], "ods": m[4]}
    missing = [y for y in YEARS if y not in links]
    if missing:
        raise SystemExit(f"No front page links for {missing}")
    return links


def main():
    sys.path.insert(0, str(repo / "scripts"))
    from check_organization import check
    check()
    OUT.mkdir(parents=True, exist_ok=True)
    idx = {int(r["year"]): D(r["index_2002_100"]) for r in read("data/summaries/toronto.price-index.csv")}
    pop = {int(r["year"]): int(r["population"]) for r in read("data/summaries/toronto.population.csv")}
    est = []
    if 2026 in idx:
        raise SystemExit("The 2026 price index is published: take out the estimate here")
    idx[2026] = idx[2025] * GROWTH_2026
    est.append("The 2026 price index isn't published yet: 2% inflation over 2025 is assumed, as on the front page.")
    if 2026 in pop:
        raise SystemExit("The 2026 population is published: take out the estimate here")
    pop[2026] = pop[2025]
    est.append("The 2026 population isn't published yet: the 2025 figure is used.")
    rev = {}
    for r in read("data/products/revisions.csv"):
        if r["published_on"] and int(r["revision"]) > rev.get(int(r["year"]), 0):
            rev[int(r["year"])] = int(r["revision"])
    links = front_page_links()
    table, years = display_labels()
    statements = {}
    for y in YEARS:
        n, sums, st, changed = export_year(y, table, years)
        statements[y] = [{"section": s["section"], "item": s["item"], "group": s["group"],
                          "amount": float(s["amount"]), "rows": int(s["rows"])} for s in st]
        print(f"{y}: {n} rows, revenues {-sums['revenue', '']/1000000:,.1f}M, expenses {sums['expense', '']/1000000:,.1f}M,"
              f" transfers {sums['transfer', '']/1000000:,.1f}M; matches the statement; {changed} labels shown differently")
    common = {"years": list(YEARS), "base_year": 2026, "statement_base": "City of Toronto budgets",
              "price_index": {y: float(idx[y]) for y in YEARS}, "population": {y: pop[y] for y in YEARS},
              "estimates": est, "trend_notes": TREND_NOTES, "revision": rev, "links": links, "statements": statements,
              "display": table}
    (OUT / "common.json").write_text(json.dumps(common, indent=1, ensure_ascii=False))
    for f in sorted(OUT.iterdir()):
        print(f"{f.name}: {f.stat().st_size/1e6:.2f} MB")


if __name__ == "__main__":
    main()
