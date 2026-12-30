"""Check a year's service codes and the "By functions" groupings against output/, and print each grouping's totals.

Every row of output/{year}.normalized-budget.csv must get one service code (mappings/codes.services.csv,
through the program codes) and one place in each grouping listed in mappings/lens-groupings.csv.
A grouping places either services or programs: the `key` column of lens-groupings.csv says which code its
lookup file is keyed by, service_code or program_code.
The totals of each grouping's top level must add up to the statement's (output/{year}.statement.csv),
in rows and dollars. It prints, for each top-level group and its groups below: rows, revenues, gross
expenses, internal charges (inside the expenses, shown on their own because they count some costs twice),
operating net and internal transfers.

A placement row covers the years in its `years` column, so any year from 2019 to 2026 can be checked.
A code that has no place in a grouping, and only $0 rows in that year (a placeholder), is skipped:
its rows are counted in the check against the statement but shown in no group, and the number skipped is
printed. A code without a place that has money in that year fails the check.

Proposed rows are read too, unless --approved-only is given. It changes nothing.

    .venv/bin/python ai-scripts/check_function_groupings.py 2026
    .venv/bin/python ai-scripts/check_function_groupings.py            # every year, 2019 to 2026
    .venv/bin/python ai-scripts/check_function_groupings.py 2025 --approved-only
"""
import argparse
import csv
import sys
from collections import defaultdict
from decimal import Decimal
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from export_dashboard import YEARS  # noqa: E402

M = ROOT / "mappings"


def span(s):
    out = []
    for p in s.split(";"):
        p = p.strip()
        if "-" in p:
            a, b = p.split("-")
            out += range(int(a), int(b) + 1)
        elif p:
            out.append(int(p))
    return out


def read(path):
    with open(path, newline="") as f:
        return list(csv.DictReader(f))


def main(year, approved_only=False):
    def ok_status(r):
        return not approved_only or r["status"].startswith("approved")

    program = {}
    for r in read(M / "codes.programs.csv"):
        if year in span(r["years"]):
            program[r["published_name"]] = r["code"]
    service = {}
    for r in read(M / "codes.services.csv"):
        if year in span(r["years"]) and ok_status(r):
            k = (r["program_code"], r["published_name"])
            if k in service:
                sys.exit(f"codes.services.csv: {k} has two codes in {year}")
            service[k] = r["code"]
    rows = read(ROOT / "output" / f"{year}.normalized-budget.csv")
    statement = read(ROOT / "output" / f"{year}.statement.csv")

    coded, missing = [], defaultdict(int)
    for r in rows:
        k = (program.get(r["program"]), r["service"])
        if k in service:
            coded.append(({"service_code": service[k], "program_code": k[0]}, r))
        else:
            missing[(r["program"], r["service"])] += 1
    print(f"{year}: {len(rows)} rows, {len(service)} service codes, {len(coded)} rows coded"
          f"{' (approved rows only)' if approved_only else ''}")
    if missing:
        for k, n in sorted(missing.items()):
            print(f"  NO CODE: {k} ({n} rows)")
    unused = set(service.values()) - {c["service_code"] for c, _ in coded}
    if unused:
        print(f"  codes with no rows in {year}: {sorted(unused)}")

    # the statement's own totals
    want = {}
    for s in statement:
        if s["group"] == "":
            want[s["item"]] = (int(s["rows"]), Decimal(s["amount"]))
        elif s["group"] == "Internal charges":
            want["Internal charges"] = (int(s["rows"]), Decimal(s["amount"]))

    failed = bool(missing)
    for g in read(M / "lens-groupings.csv"):
        levels = sorted((r for r in read(M / "lens-grouping-levels.csv")
                         if r["lens"] == g["lens"] and r["grouping"] == g["grouping"] and r["lookup_column"]),
                        key=lambda r: int(r["position"]))
        cols = [r["lookup_column"] for r in levels]
        key = g["key"]  # what this grouping places: services or programs
        what = {"service_code": "services", "program_code": "programs"}[key]
        codes = set(service.values()) if key == "service_code" else {c[key] for c, _ in coded}
        place = {}
        for i, r in enumerate(read(M / g["lookup_file"]), start=2):
            if year in span(r["years"]) and ok_status(r):
                if r[key] in place:
                    sys.exit(f"{g['lookup_file']} line {i}: {r[key]} is placed twice in {year}")
                place[r[key]] = tuple(r[c] for c in cols)
        unplaced = codes - set(place)
        # a code with no place and only $0 rows this year is a placeholder: skipped, not a failure
        has_money = {c[key] for c, r in coded if Decimal(r["amount"]) != 0}
        skipped = sorted(unplaced - has_money)
        unplaced = sorted(unplaced & has_money)
        extra = sorted(set(place) - codes)
        print(f"\n== {g['lens']} / {g['grouping']} ({g['label']}): {len(place)} {what} placed")
        if skipped:
            n = sum(1 for c, _ in coded if c[key] in skipped)
            print(f"  skipped {len(skipped)} codes with no place and $0 only in {year} ({n} rows): {skipped}")
        if unplaced:
            failed = True
            print(f"  NOT PLACED: {unplaced}")
        if extra:
            failed = True
            print(f"  PLACED BUT NO CODE: {extra}")

        agg = defaultdict(lambda: defaultdict(Decimal))
        skip = defaultdict(Decimal)  # the skipped placeholders' rows, for the check only
        for c, r in coded:
            code = c[key]
            p = place.get(code)
            if p is None and code not in skipped:
                continue
            a = Decimal(r["amount"])
            for t in ([skip] if p is None else [agg[p[:depth]] for depth in (1, 2)]):
                t["rows"] += 1
                t[r["adj_type"]] += a
                t[r["adj_type"] + "_rows"] += 1
                if r["adj_type"] == "expense" and r["group"] == "Internal charges":
                    t["internal"] += a
                    t["internal_rows"] += 1

        def m(x):
            return f"{x / 1000000:12,.1f}"
        print(f"  {'':52} {'rows':>6} {'revenues':>12} {'expenses':>12} {'int. chg.':>12} {'op. net':>12} {'transfers':>12}   ($ millions; revenues negative)")
        for k in sorted(agg, key=lambda k: [place_order(agg, k[:i + 1]) for i in range(len(k))]):
            t = agg[k]
            label = ("" if len(k) == 1 else "    ") + k[-1]
            print(f"  {label[:52]:52} {int(t['rows']):6d} {m(t['revenue'])} {m(t['expense'])} {m(t['internal'])}"
                  f" {m(t['revenue'] + t['expense'])} {m(t['transfer'])}")
        tops = [agg[k] for k in agg if len(k) == 1] + [skip]
        got = {
            "Revenues": (sum(t["revenue_rows"] for t in tops), sum(t["revenue"] for t in tops)),
            "Expenses": (sum(t["expense_rows"] for t in tops), sum(t["expense"] for t in tops)),
            "Internal charges": (sum(t["internal_rows"] for t in tops), sum(t["internal"] for t in tops)),
            "Operating surplus": (sum(t["revenue_rows"] + t["expense_rows"] for t in tops),
                                  sum(t["revenue"] + t["expense"] for t in tops)),
            "Net internal transfers": (sum(t["transfer_rows"] for t in tops), sum(t["transfer"] for t in tops)),
            "Balance": (sum(t["rows"] for t in tops), sum(t["revenue"] + t["expense"] + t["transfer"] for t in tops)),
        }
        print("  Check against the statement:")
        for item, (n, a) in got.items():
            wn, wa = want[item]
            ok = n == wn and abs(a - wa) < Decimal("0.01")
            failed |= not ok
            print(f"    {'ok  ' if ok else 'FAIL'} {item:24} rows {int(n):6d} vs {wn:6d}   ${a:,.2f} vs ${wa:,.2f}")
    print("\nAll checks passed." if not failed else "\nSOME CHECKS FAILED.")
    return 1 if failed else 0


def place_order(agg, k):
    # largest gross expenses first, within each level
    return -agg[k]["expense"]


if __name__ == "__main__":
    a = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    a.add_argument("years", nargs="*", type=int, default=list(YEARS))
    a.add_argument("--approved-only", action="store_true", help="ignore rows not marked approved")
    a = a.parse_args()
    results = {}
    for y in a.years:
        if len(a.years) > 1:
            print(f"\n######## {y}\n")
        results[y] = main(y, a.approved_only)
    if len(a.years) > 1:
        print("\nSummary: " + ", ".join(f"{y} {'ok' if not f else 'FAILED'}" for y, f in results.items()))
    sys.exit(1 if any(results.values()) else 0)
