"""Check a year's service codes and the "By functions" groupings against output/, and print each grouping's totals.

Every row of output/{year}.normalized-budget.csv must get one service code (mappings/codes.services.csv,
through the program codes) and one place in each grouping listed in mappings/lens-groupings.csv.
The totals of each grouping's top level must add up to the statement's (output/{year}.statement.csv),
in rows and dollars. It prints, for each top-level group and its groups below: rows, revenues, gross
expenses, internal charges (inside the expenses, shown on their own because they count some costs twice),
operating net and internal transfers. It reads proposed mappings too, and changes nothing.

    .venv/bin/python ai-scripts/check_function_groupings.py 2026
"""
import csv
import sys
from collections import defaultdict
from decimal import Decimal
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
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


def main(year):
    program = {}
    for r in read(M / "codes.programs.csv"):
        if year in span(r["years"]):
            program[r["published_name"]] = r["code"]
    service = {}
    for r in read(M / "codes.services.csv"):
        if year in span(r["years"]):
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
            coded.append((service[k], r))
        else:
            missing[(r["program"], r["service"])] += 1
    print(f"{year}: {len(rows)} rows, {len(service)} service codes, {len(coded)} rows coded")
    if missing:
        for k, n in sorted(missing.items()):
            print(f"  NO CODE: {k} ({n} rows)")
    unused = set(service.values()) - {c for c, _ in coded}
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
        place = {}
        for i, r in enumerate(read(M / g["lookup_file"]), start=2):
            if year in span(r["years"]):
                if r[g["key"]] in place:
                    sys.exit(f"{g['lookup_file']} line {i}: {r[g['key']]} is placed twice in {year}")
                place[r[g["key"]]] = tuple(r[c] for c in cols)
        unplaced = sorted(set(service.values()) - set(place))
        extra = sorted(set(place) - set(service.values()))
        print(f"\n== {g['lens']} / {g['grouping']} ({g['label']}): {len(place)} services placed")
        if unplaced:
            failed = True
            print(f"  NOT PLACED: {unplaced}")
        if extra:
            failed = True
            print(f"  PLACED BUT NO CODE: {extra}")

        agg = defaultdict(lambda: defaultdict(Decimal))
        for code, r in coded:
            p = place.get(code)
            if p is None:
                continue
            a = Decimal(r["amount"])
            for depth in (1, 2):
                t = agg[p[:depth]]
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
        tops = [agg[k] for k in agg if len(k) == 1]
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
    sys.exit(main(int(sys.argv[1]) if len(sys.argv) > 1 else 2026))
