"""Check the program codes and the Organization lens mappings against the City's files.

Reads working/{year}.operating-budget.csv for 2019 to 2026, the table of net expenditures
in data/summaries/2019-2026.net-budgets.csv, and these files in mappings/:
codes.programs.csv, codes.org-areas.csv, program-organization.csv, program-book-net.csv,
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
- each program's area in each year is the one whose subtotal it stands above in that
  year's budget book, and each agency is under the agencies' total. The lines without
  a program (BOOK_ONLY), and the programs without a line there (NO_LINE), are listed
  below with the reason. Any other stops the script. The book doesn't split the
  agencies into large and other, so that split isn't checked;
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
import re
import sys
from collections import defaultdict
from pathlib import Path

from export_dashboard import YEARS

repo = Path(__file__).resolve().parent.parent
MAPPINGS = repo / "mappings"  # a copy can be checked instead, to test a change: --mappings DIR
GROUPS = {"City operations": True, "Agencies": True, "Corporate accounts": False, "Not a program": False}  # needs an area?
BOOK = "data/summaries/2019-2026.net-budgets.csv"
# Lines of the book's table that aren't a program of ours, with their years
BOOK_ONLY = {
    "Toronto Community Housing Corporation Subs": (range(2019, 2020), "the label as cut off in the 2019 book: see the next one"),
    "Toronto Community Housing Corporation Subsidy": (range(2020, 2024), "the detailed budget has no row for it: it's inside other housing programs"),
    "City Manager's Office (FIFA Only)": (range(2025, 2026), "part of P10, whose other line, without FIFA, is compared"),
    "City Manager Services (FIFA Only)": (range(2026, 2027), "part of P10, whose other line, without FIFA, is compared"),
}
# Programs placed in an area or with the agencies that have no line under one in the book, with the years
NO_LINE = {
    "P03": (range(2023, 2027), "Arena Boards: under the corporate accounts from 2023. Kept with the agencies (Henrik, 2026-12-21)"),
    "P04": (range(2023, 2027), "Community Centres: under the corporate accounts from 2023. Kept with the agencies (Henrik, 2026-12-21)"),
    "P44": (YEARS, "Solid Waste Management Services: with the non-levy operations, below the City's totals"),
    "P47": (range(2019, 2024), "Toronto Atmospheric Fund: the table doesn't list it before 2024"),
    "P51": (YEARS, "Toronto Parking Authority: with the non-levy operations, below the City's totals"),
    "P58": (YEARS, "Toronto Water: with the non-levy operations, below the City's totals"),
}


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


def plain(label, drop=""):
    """A label without case, punctuation and "Sub-Total", and with "and" for "&"."""
    text = re.sub(r"[^a-z0-9 ]", " ", label.lower().replace("&", " and ").replace("sub-total", ""))
    return " ".join(w for w in text.split() if w not in drop.split())


def check_book(shown, placement):
    """Each program's area against the subtotal that it stands above in the budget book. Returns the number compared."""
    small = "toronto the and office of city s for"  # words that the book and the detailed budget use differently in names
    code, problems = defaultdict(set), []
    for c, names in shown.items():
        for y, name in names.items():
            code[y, plain(name, small)].add(c)
    for r in read("codes.programs.csv"):
        for y in span(r["years"]):
            code[y, plain(r["published_name"], small)].add(r["code"])
    for r in read("program-book-net.csv"):
        if r["book_label"] and "|" not in r["book_label"] and not r["together_with"]:
            for y in span(r["years"]):
                code[y, plain(r["book_label"], small)].add(r["program_code"])
    with open(repo / BOOK, encoding="utf-8-sig") as f:
        book = list(csv.DictReader(f))
    compared, only = set(), set()
    for y in YEARS:
        lines, done = [], False
        for r in (r for r in book if r["year"] == str(y) and not done):
            if r["kind"] == "line":
                lines.append(r["label"])
                continue
            done = r["label"] == "TOTAL - AGENCIES"  # the corporate accounts and the totals below it have no areas
            for label in lines:
                if y in BOOK_ONLY.get(label, [()])[0]:
                    only.add((label, y))
                    continue
                found = code[y, plain(label, small)]
                if len(found) != 1:
                    problems.append(f"{y}: the book's line {label!r} fits {len(found)} program codes: {' '.join(sorted(found))}")
                    continue
                c, = found
                p = placement.get((c, y))
                compared.add((c, y))
                # The 2019 book cuts an area's name off, so the start of the name is enough
                if p and not (p["group"] == "Agencies" if done else plain(p["area"]).startswith(plain(r["label"]))):
                    problems.append(f"{y}: {c} {label!r} is in {p['area'] or p['group']!r}, but stands above {r['label']!r} in the book")
            lines = []
        if not done:
            problems.append(f"{BOOK}: no table, or no total for the agencies, for {y}")
    problems += [f"{y}: {c} {p['program']!r} has no line under an area in the book" for (c, y), p in placement.items()
                 if GROUPS[p["group"]] and (c, y) not in compared and y not in NO_LINE.get(c, [()])[0]]
    problems += [f"{y}: BOOK_ONLY names {label!r}, but the book has no such line" for label, (ys, _) in BOOK_ONLY.items()
                 for y in ys if (label, y) not in only]
    fail(problems, "areas against the budget books")
    return len(compared), len(only)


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
    placed, placement = defaultdict(list), {}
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
            placement[c, y] = r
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
    compared, only = check_book(shown, placement)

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
        print(f"check_organization: {compared} programs by year stand under the same area in the budget books; "
              f"{only} lines there have no program, each with its reason")
        print("check_organization: not compared: the corporate accounts, which have no area, and these, which have no line in the book under an area or the agencies:")
        for c, (ys, why) in NO_LINE.items():
            print(f"  {c}, {ys[0]} to {ys[-1]}: {why}")
        for k in sorted(proposed):
            print(f"check_organization: the filter {k!r} is proposed, not approved; the dashboard leaves it out")
    return n


if __name__ == "__main__":
    if "--mappings" in sys.argv:
        MAPPINGS = Path(sys.argv[sys.argv.index("--mappings") + 1]).resolve()
    check()
