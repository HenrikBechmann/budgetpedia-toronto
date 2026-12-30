"""Check that every row gets exactly one code at a level (service, activity, category or sub-category), in every year.

For each year it reads the rows of working/{year}.operating-budget.csv and output/{year}.normalized-budget.csv
(the output also has the labels that journal entries add), looks up each row's code, and checks:

  - every row gets a code, and no key has two codes in the same year (the script stops if one does);
  - the rows and dollars by code add up to the year's totals;
  - every code row listed for the year is used by at least one row (warned, not failed).

Levels, their files and keys:

  service       mappings/codes.services.csv        (program code, service)   program codes from codes.programs.csv
  activity      mappings/codes.activities.csv      (service code, activity)  service codes from codes.services.csv
  category      mappings/codes.categories.csv      (expense_revenue, category)
  sub_category  mappings/codes.sub-categories.csv  (expense_revenue, sub_category)

Only some activities have codes: those of every service that has two or more named ones ("Not assigned" isn't a
name) in any year of output/. The script works out which services those are, so a service left out of the file is
found. At this level:

  - only the rows of those services are checked, and the totals are theirs, service by service. The rows and dollars
    of the other services are printed, and are not a failure;
  - a code row fails if no row uses it in a year it lists, or if its service isn't one of those services;
  - a code may belong to one service only, except AC000, for rows that give no activity;
  - every from_code must be a code in the file.

Names are matched exactly as published. Each code row has a `years` range such as 2019-2025 or 2019-2021;2023.
Proposed rows are read too, unless --approved-only is given. It changes nothing.

    .venv/bin/python ai-scripts/check_codes.py                       # services, 2019 to 2026
    .venv/bin/python ai-scripts/check_codes.py --level category 2024 2025
    .venv/bin/python ai-scripts/check_codes.py --by-code             # also rows and dollars by code and year
    .venv/bin/python ai-scripts/check_codes.py --jumps               # also year-to-year jumps in a code's amount

--jumps lists each code whose gross amount (expenses, or revenues for a revenue code) in working/ changes from one
year to the next by more than 25% and $1 million, and by 25 points more than its parent did: the program code
for a service, the service for an activity, the year's total expenses or revenues for a category. Such a code may have changed scope, so a
person should look. Labels that only journal entries add are not in working/, so they are not compared.
"""
import argparse
import csv
import functools
import sys
from collections import defaultdict
from decimal import Decimal
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from export_dashboard import YEARS  # noqa: E402

M = ROOT / "mappings"
LEVELS = {
    "service": ("codes.services.csv", "service"),
    "activity": ("codes.activities.csv", "activity"),
    "category": ("codes.categories.csv", "category"),
    "sub_category": ("codes.sub-categories.csv", "sub_category"),
}
NO_ACTIVITY = "Not assigned"  # the City's label where it gives no activity
NO_ACTIVITY_CODE = "AC000"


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


def codes_for(level, year, approved_only):
    """{key: code} for one year, and the code rows listed for it."""
    file, _ = LEVELS[level]
    table, listed = {}, []
    for r in read(M / file):
        if approved_only and not r["status"].startswith("approved"):
            continue
        if year not in span(r["years"]):
            continue
        if level == "service":
            k = (r["program_code"], r["published_name"])
        elif level == "activity":
            k = (r["service_code"], r["published_name"])
        else:
            k = (r["expense_revenue"], r["published_name"])
        if k in table and table[k] != r["code"]:
            sys.exit(f"{file}: {k} has two codes in {year}: {table[k]} and {r['code']}")
        table[k] = r["code"]
        listed.append((r["code"], k))
    return table, listed


def programs_for(year):
    out = {}
    for r in read(M / "codes.programs.csv"):
        if year in span(r["years"]):
            out[r["published_name"]] = r["code"]
    return out


def services_for(year):
    """{(program code, service): service code} for one year."""
    return codes_for("service", year, False)[0]


def key_of(level, r, programs, services=None):
    if level in ("service", "activity"):
        k = (programs.get(r["program"], f"? {r['program']}"), r["service"])
        return k if level == "service" else (services.get(k, f"? {k}"), r["activity"])
    return (r["expense_revenue"], r[LEVELS[level][1]])


@functools.cache
def services_with_activities():
    """The service codes with two or more named activities in any year of output/."""
    out = set()
    for y in YEARS:
        programs, services, names = programs_for(y), services_for(y), defaultdict(set)
        for r in read(ROOT / "output" / f"{y}.normalized-budget.csv"):
            s, a = key_of("activity", r, programs, services)
            if a != NO_ACTIVITY:
                names[s].add(a)
        out |= {s for s, n in names.items() if len(n) > 1}
    return out


def check_activity_file(approved_only):
    """Problems in codes.activities.csv that don't depend on a year's rows."""
    rows = [r for r in read(M / LEVELS["activity"][0]) if not approved_only or r["status"].startswith("approved")]
    covered, codes, owner, problems = services_with_activities(), {r["code"] for r in rows}, defaultdict(set), []
    for r in rows:
        owner[r["code"]].add(r["service_code"])
        if r["service_code"] not in covered:
            problems.append(f"{r['code']}: {r['service_code']} doesn't have two or more named activities in any year")
        if (r["code"] == NO_ACTIVITY_CODE) != (r["published_name"] == NO_ACTIVITY):
            problems.append(f"{r['code']}: {NO_ACTIVITY_CODE} is for \"{NO_ACTIVITY}\" only")
        for f in filter(None, r["from_code"].split(";")):
            if f not in codes:
                problems.append(f"{r['code']}: from_code {f} isn't in the file")
    problems += [f"{c}: belongs to more than one service: {', '.join(sorted(s))}"
                 for c, s in sorted(owner.items()) if len(s) > 1 and c != NO_ACTIVITY_CODE]
    problems += [f"{s}: has two or more named activities, but no codes" for s in
                 sorted(covered - {r["service_code"] for r in rows})]
    return problems


def check(level, year, source, approved_only):
    path = (ROOT / "working" / f"{year}.operating-budget.csv" if source == "working"
            else ROOT / "output" / f"{year}.normalized-budget.csv")
    rows = read(path)
    table, listed = codes_for(level, year, approved_only)
    programs = programs_for(year) if level in ("service", "activity") else None
    services = services_for(year) if level == "activity" else None
    others = []
    if level == "activity":
        covered, everything, rows, others = services_with_activities(), rows, [], []
        for r in everything:
            (rows if key_of(level, r, programs, services)[0] in covered else others).append(r)

    total_rows, total = len(rows), sum(Decimal(r["amount"] or 0) for r in rows)
    per_code = defaultdict(lambda: [0, Decimal(0)])
    missing = defaultdict(lambda: [0, Decimal(0)])
    per_service = defaultdict(lambda: [0, Decimal(0), 0, Decimal(0)])  # rows and dollars, then those with a code
    used_keys = set()
    for r in rows:
        k = key_of(level, r, programs, services)
        a = Decimal(r["amount"] or 0)
        per_service[k[0]][0] += 1
        per_service[k[0]][1] += a
        if k in table:
            per_service[k[0]][2] += 1
            per_service[k[0]][3] += a
            per_code[table[k]][0] += 1
            per_code[table[k]][1] += a
            used_keys.add(k)
        else:
            missing[k][0] += 1
            missing[k][1] += a

    coded_rows = sum(v[0] for v in per_code.values())
    coded = sum(v[1] for v in per_code.values())
    miss_rows = sum(v[0] for v in missing.values())
    miss = sum(v[1] for v in missing.values())
    ok = not missing and coded_rows == total_rows and coded == total
    print(f"{year} {source:7} {'ok  ' if ok else 'FAIL'} rows {total_rows:6,}  ${money(total):>17}  "
          f"coded {coded_rows:6,}  ${money(coded):>17}  codes used {len(per_code):4}  "
          f"uncoded {miss_rows:,} rows ${money(miss)}")
    for k, (n, a) in sorted(missing.items()):
        print(f"    NO CODE: {k} ({n} rows, ${money(a)})")
    if level == "activity":
        off = [s for s, (n, a, cn, ca) in sorted(per_service.items()) if (n, a) != (cn, ca)]
        print(f"        {len(per_service)} services, {len(per_service) - len(off)} adding up"
              f"{': not ' + ', '.join(off) if off else ''}; not checked: {len(others):,} rows "
              f"${money(sum(Decimal(r['amount'] or 0) for r in others))} in services with fewer than two named activities")
    return ok, per_code, used_keys, listed


def money(d):
    """Dollars to the cent, for display only: the check itself compares exact sums."""
    return f"{Decimal(d).quantize(Decimal('0.01')):,}"


def jumps(level, years, approved_only, pct=25, floor=1000000):
    """Year-to-year changes in each code's gross amount, from working/, beyond its parent's change."""
    amt, parent_amt, parent_of = defaultdict(Decimal), defaultdict(Decimal), {}
    for y in years:
        table, _ = codes_for(level, y, approved_only)
        programs = programs_for(y) if level in ("service", "activity") else None
        services = services_for(y) if level == "activity" else None
        for r in read(ROOT / "working" / f"{y}.operating-budget.csv"):
            k = key_of(level, r, programs, services)
            if k not in table:
                continue
            expense = r["expense_revenue"].lower().startswith("exp")
            if level in ("service", "activity") and not expense:
                continue  # services and activities: gross expenses only
            a = Decimal(r["amount"] or 0) * (1 if expense else -1)  # revenues are negative in the files
            parent = k[0] if level in ("service", "activity") else r["expense_revenue"]
            amt[(table[k], y)] += a
            parent_amt[(parent, y)] += a
            parent_of[(table[k], y)] = parent
    out = []
    for (c, y) in sorted(amt):
        if (c, y - 1) not in amt:
            continue
        a, b = amt[(c, y - 1)], amt[(c, y)]
        if abs(b - a) < floor:
            continue
        change = (b - a) / max(abs(a), 1) * 100
        p = parent_of[(c, y)]
        pa, pb = parent_amt.get((p, y - 1), Decimal(0)), parent_amt[(p, y)]
        pchange = (pb - pa) / max(abs(pa), 1) * 100 if pa else None
        if abs(change) <= pct or (pchange is not None and abs(change - pchange) <= pct):
            continue
        out.append((c, y, a, b, change, p, pchange))
    return out


def main():
    p = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    p.add_argument("years", nargs="*", type=int, default=list(YEARS))
    p.add_argument("--level", choices=LEVELS, default="service")
    p.add_argument("--approved-only", action="store_true", help="ignore rows not marked approved")
    p.add_argument("--by-code", action="store_true", help="print rows and dollars by code and year (output)")
    p.add_argument("--jumps", action="store_true", help="print year-to-year jumps in a code's amount (working)")
    a = p.parse_args()

    print(f"level: {a.level}  ({LEVELS[a.level][0]}{', approved rows only' if a.approved_only else ''})")
    all_ok, grid = True, defaultdict(dict)
    if a.level == "activity":
        for problem in check_activity_file(a.approved_only):
            print(f"    FAIL {problem}")
            all_ok = False
    for y in a.years:
        used = set()
        for source in ("working", "output"):
            ok, per_code, used_keys, listed = check(a.level, y, source, a.approved_only)
            all_ok &= ok
            used |= used_keys
            if source == "output":
                for c, v in per_code.items():
                    grid[c][y] = v
        # a listed key may be in working/ only (2021 filler rows) or output/ only (labels added by journal entries)
        for c, k in sorted({(c, k) for c, k in listed if k not in used}):
            print(f"    listed for {y} but no rows in working/ or output/: {c} {k}")
            all_ok &= a.level != "activity"
    if a.by_code:
        print("\nby code (output/): rows / $ millions")
        print("code    " + "".join(f"{y:>16}" for y in a.years))
        for c in sorted(grid):
            print(f"{c:8}" + "".join(
                f"{grid[c][y][0]:>6} {grid[c][y][1] / 1000000:>9.1f}" if y in grid[c] else f"{'':>16}"
                for y in a.years))
    if a.jumps:
        print(f"\njumps (working/, gross): over 25% and $1M, and 25 points beyond the parent's change")
        for c, y, x0, x1, ch, p, pch in jumps(a.level, a.years, a.approved_only):
            pc = "new" if pch is None else f"{pch:+.0f}%"
            print(f"  {c:6} {y - 1}-{y}  {x0 / 1000000:>9.1f} -> {x1 / 1000000:>9.1f} $M  {ch:+7.0f}%   ({p} {pc})")
    print("\nall years ok" if all_ok else "\nFAILED: see the lines marked FAIL, NO CODE or listed")
    sys.exit(0 if all_ok else 1)


if __name__ == "__main__":
    main()
