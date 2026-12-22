"""Check the program codes and the Organization lens mappings against the City's files.

Reads working/{year}.operating-budget.csv for 2019 to 2026, and these files in mappings/:
codes.programs.csv, codes.org-areas.csv, program-organization.csv,
organization-sources.csv, program-scope-changes.csv, lens-notes.csv, filters.csv
and program-filters.csv.

Checks, and stops on the first kind of failure:
- every program name in working/ has exactly one code for its year, and every
  name-year in codes.programs.csv is in working/;
- program-organization.csv places every code in every year it exists, once,
  with year ranges that don't overlap;
- every area's years have data in working/ (an area for a year still to come waits
  for that year's files);
- each placement's group is known, and its area, if any, is an approved area for
  every year of the range, in the same group and with the same name;
- the program column lists the unit's display names over the range, in order;
- a placement that is ours rather than the City's has a note saying why;
- every year has a source table, every code that another file names exists, and
  every row is approved (withdrawn area codes are kept, so they aren't reused,
  but nothing may point to them);
- each filter has one default value, and program-filters.csv gives a code at most
  one value of a filter in any year, only in years the code exists, and only values
  that filters.csv defines. A filter still proposed is reported, not refused: the
  dashboard leaves it out until it is approved.

It writes nothing. Run it by itself, or through scripts/export_dashboard.py, which
runs it on every build:

    .venv/bin/python scripts/check_organization.py [--mappings DIR]
"""
import csv
import sys
from collections import defaultdict
from pathlib import Path

repo = Path(__file__).resolve().parent.parent
MAPPINGS = repo / "mappings"  # a copy can be checked instead, to test a change: --mappings DIR
YEARS = range(2019, 2027)
GROUPS = {"City operations": True, "Agencies": True, "Corporate accounts": False, "Not a program": False}  # needs an area?


def read(name):
    with open(MAPPINGS / name, encoding="utf-8-sig") as f:
        return list(csv.DictReader(f))


def span(years):
    a, _, b = years.partition("-")
    return range(int(a), int(b or a) + 1)


def fail(problems, what):
    if problems:
        raise SystemExit(f"check_organization: {what}:\n  " + "\n  ".join(problems[:20])
                         + (f"\n  ... and {len(problems) - 20} more" if len(problems) > 20 else ""))


def check(quiet=False):
    # Program names in the City's files, by year.
    published = {}
    for y in YEARS:
        with open(repo / f"working/{y}.operating-budget.csv", encoding="utf-8-sig") as f:
            published[y] = {r["program"].strip() for r in csv.DictReader(f)}

    # Program codes.
    code_of, shown = {}, defaultdict(dict)
    problems = []
    for r in read("codes.programs.csv"):
        if not r["status"].startswith("approved"):
            problems.append(f"codes.programs.csv: {r['code']} {r['published_name']!r} is {r['status']!r}")
        for y in span(r["years"]):
            if (y, r["published_name"]) in code_of:
                problems.append(f"codes.programs.csv: {r['published_name']!r} has two codes in {y}")
            code_of[y, r["published_name"]] = r["code"]
            shown[r["code"]][y] = r["display_name"]
            if r["published_name"] not in published[y]:
                problems.append(f"codes.programs.csv: {r['published_name']!r} isn't in working/{y}")
    for y in YEARS:
        problems += [f"working/{y}: {p!r} has no code in codes.programs.csv" for p in sorted(published[y]) if (y, p) not in code_of]
    fail(problems, "program codes")

    # Areas: name and group by code and year.
    area, withdrawn = {}, set()
    for r in read("codes.org-areas.csv"):
        if r["status"].startswith("withdrawn"):
            withdrawn.add(r["code"])
            continue
        if not r["status"].startswith("approved"):
            problems.append(f"codes.org-areas.csv: {r['code']} is {r['status']!r}")
        if r["group"] not in GROUPS:
            problems.append(f"codes.org-areas.csv: {r['code']} has an unknown group {r['group']!r}")
        for y in span(r["years"]):
            if y not in YEARS:
                problems.append(f"codes.org-areas.csv: {r['code']} names {y}, which has no data in working/")
            if (r["code"], y) in area:
                problems.append(f"codes.org-areas.csv: {r['code']} has two names in {y}")
            area[r["code"], y] = (r["name"], r["group"])
        if r["from_code"]:
            problems += [f"codes.org-areas.csv: {r['code']} comes from unknown {c}" for c in r["from_code"].split()
                         if not any(k == c for k, _ in area) and c not in withdrawn]
    fail(problems, "area codes")

    # Placements.
    placed = defaultdict(list)
    ours = 0
    for i, r in enumerate(read("program-organization.csv"), start=2):
        where = f"program-organization.csv line {i} ({r['program_code']} {r['years']})"
        c, ys = r["program_code"], span(r["years"])
        if c not in shown:
            problems.append(f"{where}: unknown code")
            continue
        if not r["status"].startswith("approved"):
            problems.append(f"{where}: status is {r['status']!r}")
        for y in ys:
            if y not in shown[c]:
                problems.append(f"{where}: the code has no name in {y}")
            placed[c].append(y)
        names = []
        for y in ys:
            if y in shown[c] and shown[c][y] not in names:
                names.append(shown[c][y])
        if r["program"] != " / ".join(names):
            problems.append(f"{where}: program should read {' / '.join(names)!r}")
        if r["group"] not in GROUPS:
            problems.append(f"{where}: unknown group {r['group']!r}")
        elif GROUPS[r["group"]] != bool(r["area_code"]):
            problems.append(f"{where}: group {r['group']!r} {'needs' if GROUPS[r['group']] else 'takes no'} area")
        if r["area_code"]:
            if r["area_code"] in withdrawn:
                problems.append(f"{where}: area {r['area_code']} is withdrawn")
            for y in ys:
                a = area.get((r["area_code"], y))
                if a is None:
                    problems.append(f"{where}: area {r['area_code']} doesn't exist in {y}")
                elif a != (r["area"], r["group"]):
                    problems.append(f"{where}: area {r['area_code']} is {a[0]!r} in group {a[1]!r} in {y}")
        if r["our_placement"] not in ("", "yes"):
            problems.append(f"{where}: our_placement must be 'yes' or empty")
        if r["our_placement"] == "yes":
            ours += 1
            if not r["note"]:
                problems.append(f"{where}: our own placement needs a note")
    for c, ys in shown.items():
        got = sorted(placed.get(c, []))
        if got != sorted(ys):
            problems.append(f"program-organization.csv: {c} is placed in {got}, but exists in {sorted(ys)}")
    fail(problems, "Organization lens placements")

    # Sources and the other files that name codes.
    years_with_source = {int(r["year"]) for r in read("organization-sources.csv") if r["status"].startswith("approved")}
    problems += [f"organization-sources.csv: no table for {y}" for y in YEARS if y not in years_with_source]
    for r in read("program-scope-changes.csv"):
        problems += [f"program-scope-changes.csv: {r['year']} {r['service']!r}: unknown code {c}"
                     for c in (r["from_code"], r["to_code"]) if c not in shown]
    for r in read("lens-notes.csv"):
        problems += [f"lens-notes.csv: {r['note_id']}: unknown code {c}"
                     for c in r["applies_to"].replace(";", " ").split() if c != "lens" and c not in shown]
    fail(problems, "sources and references")

    # Filters: values by program code and year, on top of any lens.
    values, defaults, proposed = defaultdict(dict), defaultdict(list), set()
    for r in read("filters.csv"):
        values[r["filter"]][r["value"]] = r["status"]
        if r["default"] == "yes":
            defaults[r["filter"]].append(r["value"])
        if r["status"].startswith("proposed"):
            proposed.add(r["filter"])
        elif not r["status"].startswith("approved"):
            problems.append(f"filters.csv: {r['filter']} {r['value']!r} is {r['status']!r}")
    problems += [f"filters.csv: {k} needs exactly one default value, has {defaults[k]}" for k in values if len(defaults[k]) != 1]
    given = {}
    for i, r in enumerate(read("program-filters.csv"), start=2):
        where = f"program-filters.csv line {i} ({r['filter']} {r['program_code']} {r['years']})"
        c = r["program_code"]
        if r["value"] not in values.get(r["filter"], {}):
            problems.append(f"{where}: {r['value']!r} isn't a value of {r['filter']!r} in filters.csv")
        if r["status"].startswith("proposed"):
            proposed.add(r["filter"])
        elif not r["status"].startswith("approved"):
            problems.append(f"{where}: status is {r['status']!r}")
        if c not in shown:
            problems.append(f"{where}: unknown code")
            continue
        names = []
        for y in span(r["years"]):
            if y not in shown[c]:
                problems.append(f"{where}: the code has no name in {y}")
                continue
            if (r["filter"], c, y) in given:
                problems.append(f"{where}: already has a value in {y}")
            given[r["filter"], c, y] = r["value"]
            if shown[c][y] not in names:
                names.append(shown[c][y])
        if r["program"] != " / ".join(names):
            problems.append(f"{where}: program should read {' / '.join(names)!r}")
    fail(problems, "filters")

    n = sum(len(v) for v in placed.values())
    if not quiet:
        print(f"check_organization: {len(shown)} codes, {len(code_of)} name-years, {n} placements "
              f"({ours} rows are our own placement, each with a note); all match working/")
        for k in sorted(proposed):
            print(f"check_organization: the filter {k!r} is proposed, not approved; the dashboard leaves it out")
    return n


if __name__ == "__main__":
    if "--mappings" in sys.argv:
        MAPPINGS = Path(sys.argv[sys.argv.index("--mappings") + 1]).resolve()
    check()
