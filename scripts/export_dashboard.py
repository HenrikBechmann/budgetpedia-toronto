"""Write the dashboard's data, from output/ and data/summaries/.

Reads output/{year}.normalized-budget.csv and output/{year}.statement.csv for
2019 to 2026, data/summaries/toronto.price-index.csv and toronto.population.csv,
data/products/revisions.csv, and the links on the front page.

Writes into web/dashboard/public/data/:
- year-{year}.json: every row of the year, with its labels stored once in lists
  and the rows as lists of numbers. Nothing is added up or dropped.
- common.json: the statement lines for every year, the price index and
  population, the latest revision and the links for each year, the display
  labels from mappings/display-labels.csv, and the notes on years that can't be
  compared, from mappings/trend-notes.csv. Each note is a lasting break between
  two years in a row, or a period of years; the file says which, so changing it
  changes no code. Notes still waiting for Henrik are written too, and listed.
- common.json also gets "moves", from mappings/program-scope-changes.csv
  (cbrief-058): each service that moved to another program, with the names that
  the service and the two programs had in the year before the move and in the
  year of it, and the service's expenses in each, added up from output/, with
  what stayed in the old program where only part of it moved. Checks, and stops
  on failure: under one service code, the service has rows in the old program
  the year before and in the new one that year, and none with money in the new
  one the year before.
- lenses.json: the lenses and filters, from the mapping files, and nothing about
  them is written here. mappings/lenses.csv lists the lenses and
  mappings/lens-levels.csv their levels. A lens whose top levels come from a
  lookup file by program code (the Organization lens, from
  program-organization.csv) gets that file's values for every code and year, its
  notes, and which placements are ours. With restate = latest it also gets each
  code's placement in the last year, for trends in that year's structure.
  mappings/filters.csv and program-filters.csv give the filters. Each file's last
  commit date is recorded, as "Groupings as of".
- common.json also gets "staffing", from output/staffing.csv (cbrief-042): for
  each year and program code, the operating positions and where the count comes
  from, pay and support, and the figures per position. The long notes are stored
  once, in a list. Nothing is added up here: the dashboard adds up groups.
  Checks, and stops on failure: every code in it has rows in that year.
- support.json: the figures of the page "How the budget adds up to the property
  tax" (cbrief-060). scripts/export_support.py works them out and checks them.

The year files keep the City's labels as published. mappings/display-labels.csv
says how the dashboard shows a few of them, such as names with a stray "z" or "x"
in front. Checks, and stops on failure: every label in that table is in the
years it names; no other label starts with a stray prefix; and no display label
is the same as another label of the same column and year, which would merge them.

Each row of a service that is in mappings/codes.activities.csv also has an activity
code (cbrief-062), found from its service's code and its activity's name. A row of any
other service has an empty one. AC000, the code for rows that give no activity, is
marked "none", because it can hold money but isn't an activity to follow.

Checks, and stops on failure: each year's rows add up to every line of its
statement, to the cent, and the row count equals the file's. Every row has a
program code (from mappings/codes.programs.csv, by year and published name), and
under each lens a place. Each place's total, by statement line, is then found a
second way, from the lookup's codes to their published names and the rows with
those names, and must be the same, with every row in exactly one place; in each
year and in the last year's structure, at every level that is looked up (group,
area and agency) and for each code by itself. Under each filter, every row has one
value, and the rows with a listed value are exactly those of the programs listed
for it, found the same second way. First it runs
scripts/check_organization.py on the program codes, the Organization lens and the
filters.

To test a change to the mappings without touching them, give a copy and another
output folder: --mappings DIR --out DIR. Nothing in mappings/ is changed.

Estimates, labelled as such in common.json:
- The 2026 price index isn't published: 2% over 2025, as on the front page.
- The 2026 population isn't published: the 2025 figure is used.
"""
import csv
import json
import subprocess
import sys
import re
from collections import defaultdict
from decimal import Decimal as D
from pathlib import Path

repo = Path(__file__).resolve().parent.parent
OUT = repo / "web/dashboard/public/data"
MAPPINGS = repo / "mappings"
YEARS = range(2019, 2027)  # the one list of the years: the other scripts, and those in ai-scripts/, take it from here
_not_listed = sorted(p.name[:4] for p in (repo / "output").glob("*.normalized-budget.csv") if int(p.name[:4]) not in YEARS)
if _not_listed:
    raise SystemExit(f"output/ has {', '.join(_not_listed)}, but YEARS in scripts/export_dashboard.py covers {YEARS[0]} to {YEARS[-1]}. Add the year there")
GROWTH_2026 = D("1.02")

read = lambda p: csv.DictReader(open(repo / p, encoding="utf-8-sig"))

# The columns kept for each row. Those with labels are stored once per year in "labels".
LABELLED = ["source_file", "source_sheet", "program_code", "program", "service", "activity", "category", "sub_category",
            "commitment_item", "type", "line", "adj_category", "flag", "row_kind", "entry_id",
            "service_code", "category_code", "sub_category_code", "activity_code"]
# The coded levels below the program, and their files, from ai-scripts/check_codes.py, which matches the names.
# Activities come after services, because their key holds the service's code. Only the services in codes.activities.csv
# have activity codes: a row of any other has an empty one (cbrief-062)
CODED = {"service": "service_code", "activity": "activity_code", "category": "category_code", "sub_category": "sub_category_code"}
COLUMNS = LABELLED + ["source_row", "is_offset", "amount"]


STRAY_PREFIX = re.compile(r"^[xz](?=[A-Z])")


def mread(name):
    with open(MAPPINGS / name, encoding="utf-8-sig") as f:
        return list(csv.DictReader(f))


def span(years):
    """ "2019-2026", "2024", or several such joined by ";" ("2019;2021-2023")."""
    out = []
    for part in years.split(";"):
        a, _, b = part.strip().partition("-")
        out += range(int(a), int(b or a) + 1)
    return out


def approved(r):
    return r["status"].startswith("approved")


# The dashboard's measures, as its address names them (measure= in web/dashboard/src/url.ts), and "staffing" for a note
# on the staffing figures alone, which never shows with amounts
MEASURES = {"expenses", "revenues", "transfers", "net", "from", "to", "staffing"}


def trend_notes():
    """The notes on years that can't be compared, from mappings/trend-notes.csv, and those still waiting for Henrik.

    A break is between two years in a row: it shows when the years compared are on either side of it.
    A period shows when either year is within it. Which one a note is, is data: the kind column.
    So is a note that shows under some measures only: the measures column."""
    out, waiting, seen = [], [], set()
    known = {r["code"] for f in ("codes.programs.csv", "codes.services.csv", "codes.categories.csv", "codes.sub-categories.csv",
                                    "codes.activities.csv")
             for r in mread(f)}
    for i, r in enumerate(mread("trend-notes.csv"), start=2):
        where = f"trend-notes.csv line {i} ({r['note_id']})"
        years = list(span(r["years"]))
        if r["note_id"] in seen or not r["note_id"]:
            raise SystemExit(f"{where}: the note_id is missing or used twice")
        seen.add(r["note_id"])
        if r["kind"] not in ("break", "period"):
            raise SystemExit(f"{where}: kind is {r['kind']!r}, not break or period")
        if not years or years[0] not in YEARS or years[-1] not in YEARS:
            raise SystemExit(f"{where}: years {r['years']!r} aren't within {YEARS[0]} to {YEARS[-1]}")
        if r["kind"] == "break" and len(years) != 2:
            raise SystemExit(f"{where}: a break names the two years on either side of it, not {r['years']!r}")
        if not r["text"].strip() or not r["source"].strip():
            raise SystemExit(f"{where}: the text or the source is missing")
        codes = [x for x in r["codes"].split("|") if x]
        unknown = [x for x in codes if x not in known]
        if unknown:
            raise SystemExit(f"{where}: {unknown} aren't codes in mappings/codes.*.csv")
        if not (codes or r["lines"] or r["below_lines"]):
            raise SystemExit(f"{where}: the note names no line and no code")
        # The only measures a note shows under, as the dashboard's address names them; none means every measure (cbrief-055)
        measures = [x for x in r["measures"].split("|") if x]
        if set(measures) - MEASURES:
            raise SystemExit(f"{where}: measures {r['measures']!r} aren't among {sorted(MEASURES)}")
        for c in ("status", "kind_status"):
            if r[c].startswith("withdrawn"):
                break
            if not r[c].startswith(("approved", "proposed", "draft")):
                raise SystemExit(f"{where}: {c} is {r[c]!r}")
            if not approved({"status": r[c]}):
                waiting.append(f"{r['note_id']}: {'the wording (not shown)' if c == 'status' else 'the kind, ' + r['kind']}")
        else:
            # Only notes whose wording is approved are shown; a proposed kind or years is shown and listed
            if approved(r):
                out.append({"id": r["note_id"], "kind": r["kind"], "years": years,
                            "lines": [x for x in r["lines"].split("|") if x], "below": [x for x in r["below_lines"].split("|") if x],
                            "codes": codes, "text": r["text"], "source": r["source"],
                            **({"measures": measures} if measures else {})})
    return out, waiting


def program_codes():
    """{(year, published name): code}, and {code: {year: published name}}."""
    code_of, name_of = {}, defaultdict(dict)
    for r in mread("codes.programs.csv"):
        for y in span(r["years"]):
            code_of[y, r["published_name"]] = r["code"]
            name_of[r["code"]][y] = r["published_name"]
    return code_of, name_of


def level_codes():
    """Each year's code tables for the coded levels below the program, {year: {level: {key: code}}}, from
    ai-scripts/check_codes.py (approved rows only), and every code's name and whether it is hidden:
    {level: {code: {"name": ..., "hidden": ...}}}, programs included.

    A code's name is its display name in the latest year it has, corrected as its label is, from
    mappings/display-labels.csv. A code is hidden when every row of it is a
    placeholder with $0 only, or not a unit at all (the 2021 filler rows): those never show as lines. The code for rows
    that give no activity (AC000) is marked "none" instead: it's no line either, but it can hold money."""
    import check_codes
    check_codes.M = MAPPINGS
    shown, _ = display_labels()
    tables = {y: {lv: check_codes.codes_for(lv, y, True)[0] for lv in CODED} for y in YEARS}
    info = {}
    for lv, f in [("program", "codes.programs.csv")] + [(lv, check_codes.LEVELS[lv][0]) for lv in CODED]:
        latest, hidden = {}, defaultdict(lambda: True)
        for r in mread(f):
            if not approved(r):
                continue
            last = max(check_codes.span(r["years"]))
            if r["code"] not in latest or last > latest[r["code"]][0]:
                latest[r["code"]] = (last, r["display_name"])
            hidden[r["code"]] &= r["change"].startswith(("placeholder", "not a"))
        info[lv] = {c: {"name": shown[lv].get(n, n), **({"none": True} if c == check_codes.NO_ACTIVITY_CODE else {"hidden": True} if hidden[c] else {})} for c, (_, n) in sorted(latest.items())}
    return tables, info


def activity_services():
    """The services whose activities have codes: those in codes.activities.csv, approved rows only."""
    return sorted({r["service_code"] for r in mread("codes.activities.csv") if approved(r)})


def groupings_as_of(files):
    """The date of the last commit that changed each mapping file. A file with changes not yet committed says so."""
    dates = {}
    for f in sorted(files):
        if MAPPINGS != repo / "mappings":
            dates[f] = "a test copy"
            continue
        run = lambda *a: subprocess.run(["git", *a, "--", str(MAPPINGS / f)], cwd=repo, capture_output=True, text=True).stdout.strip()
        date = run("log", "-1", "--format=%cd", "--date=short")
        dates[f] = date if date and not run("status", "--porcelain") else "changes not yet committed"
    dated = [d for d in dates.values() if d[:1].isdigit()]
    return {"date": max(dated) if dated else "", "complete": len(dated) == len(dates), "files": dates}


# The group of mappings/program-organization.csv that holds the corporate accounts, where the City collects its taxes
CORPORATE_GROUP = "Corporate accounts"


def corporate_accounts(with_rows):
    """Each year's corporate accounts: the program codes that mappings/program-organization.csv places in the group
    "Corporate accounts". The dashboard's two measures of all the money (cbrief-055) count their revenue as taxes and
    general revenue, so the list is a grouping: it comes from the mapping file, not from the dashboard's code."""
    out = {y: set() for y in YEARS}
    for i, r in enumerate(mread("program-organization.csv"), start=2):
        if r["group"] != CORPORATE_GROUP:
            continue
        if not approved(r):
            raise SystemExit(f"program-organization.csv line {i}: status is {r['status']!r}")
        for y in span(r["years"]):
            if y in out and r["program_code"] in with_rows[y]:
                out[y].add(r["program_code"])
    for y in YEARS:
        if not out[y]:
            raise SystemExit(f"program-organization.csv: no program with rows is in the group {CORPORATE_GROUP!r} in {y}")
    return {y: sorted(out[y]) for y in YEARS}


BOOK_RESULTS = ("matches", "subsidy", "subsidy together")


def book_net(with_rows):
    """Where a program's taxes and general revenue can be checked against the budget book, from
    mappings/program-book-net.csv: by year and program code, "matches" (within $50,000 of the net budget beside
    the program in the book's table of net expenditures), "subsidy" (so once the table's line for the Toronto
    Community Housing subsidy is added) or "subsidy together" (so only for two programs together, 2022). A
    program and year without a row gets no claim on the dashboard. ai-scripts/check_all_money.mjs (check 4)
    tests every row against the books, which this script doesn't read."""
    out, pairs = {y: {} for y in YEARS}, {}
    known = {r["code"] for r in mread("codes.programs.csv")}
    for i, r in enumerate(mread("program-book-net.csv"), start=2):
        where = f"program-book-net.csv line {i}"
        code, other = r["program_code"], r["together_with"]
        if code not in known or (other and other not in known):
            raise SystemExit(f"{where}: {code!r} or {other!r} isn't a code in mappings/codes.programs.csv")
        if r["result"] not in BOOK_RESULTS:
            raise SystemExit(f"{where}: result is {r['result']!r}, not one of {BOOK_RESULTS}")
        if (r["result"] == "subsidy together") != bool(other):
            raise SystemExit(f"{where}: together_with goes with the result \"subsidy together\", and only with it")
        if not r["reason"].strip() or not r["source"].strip():
            raise SystemExit(f"{where}: the reason or the source is missing")
        if not approved(r):
            raise SystemExit(f"{where}: status is {r['status']!r}")
        for y in span(r["years"]):
            if y not in out or code not in with_rows[y]:
                raise SystemExit(f"{where}: {code} has no rows in {y}")
            if code in out[y]:
                raise SystemExit(f"{where}: {code} has two rows for {y}")
            out[y][code] = r["result"]
            if other:
                pairs[(y, code)] = other
    for (y, code), other in pairs.items():
        if pairs.get((y, other)) != code:
            raise SystemExit(f"program-book-net.csv: {code} is together with {other} in {y}, but not the reverse")
    return {y: dict(sorted(out[y].items())) for y in YEARS}


def lenses(name_of, display):
    """The lenses, from mappings/lenses.csv and lens-levels.csv, with their lookups by code and year."""
    files = {"lenses.csv", "lens-levels.csv", "lens-notes.csv", "codes.programs.csv"}
    levels = defaultdict(list)
    for r in mread("lens-levels.csv"):
        if not approved(r):
            raise SystemExit(f"lens-levels.csv: {r['lens']} {r['column']} is {r['status']!r}")
        levels[r["lens"]].append((int(r["position"]), r))
    notes = defaultdict(list)
    for r in mread("lens-notes.csv"):
        if approved(r):
            parts = r["applies_to"].replace(";", " ").split()
            notes[r["lens"]].append({"id": r["note_id"], "text": r["text"], "source": r["source"],
                                     "lens": "lens" in parts, "codes": [c for c in parts if c != "lens"]})
    out = []
    for r in sorted(mread("lenses.csv"), key=lambda r: int(r["order"])):
        if not approved(r):
            print(f"lenses.csv: {r['lens']} is {r['status']!r}; left out")
            continue
        lv = [x for _, x in sorted(levels[r["lens"]], key=lambda t: t[0])]
        if [p for p, _ in sorted(levels[r["lens"]], key=lambda t: t[0])] != list(range(1, len(lv) + 1)):
            raise SystemExit(f"lens-levels.csv: the positions of {r['lens']} aren't 1 to {len(lv)}")
        looked = [x for x in lv if x["lookup_column"]]
        if lv[:len(looked)] != looked:
            raise SystemExit(f"lens-levels.csv: {r['lens']}: the levels from a lookup must come first")
        if looked and (not r["lookup_file"] or lv[len(looked)]["column"] != "program"):
            raise SystemExit(f"lens-levels.csv: {r['lens']}: levels from a lookup need a lookup file and the program level after them")
        for x in lv:
            if (x["column"] in LABELLED) == bool(x["lookup_column"]):
                raise SystemExit(f"lens-levels.csv: {r['lens']} {x['column']}: a row column, or a new column from a lookup")
        if not r.get("in_sentence"):
            raise SystemExit(f"lenses.csv: {r['lens']} has no in_sentence name")
        lens = {"id": r["lens"], "label": r["label"], "in_sentence": r["in_sentence"],
                "levels": [{"column": x["column"], "name": x["name"], "lookup": bool(x["lookup_column"])} for x in lv],
                "notes": notes.get(r["lens"], [])}
        if r["lookup_file"]:
            files.add(r["lookup_file"])
            lookup, ours, why = defaultdict(dict), defaultdict(dict), defaultdict(dict)
            for i, row in enumerate(mread(r["lookup_file"]), start=2):
                if not approved(row):
                    raise SystemExit(f"{r['lookup_file']} line {i}: status is {row['status']!r}")
                for y in span(row["years"]):
                    if row["program_code"] in lookup[y]:
                        raise SystemExit(f"{r['lookup_file']} line {i}: {row['program_code']} is placed twice in {y}")
                    lookup[y][row["program_code"]] = [row[x["lookup_column"]] for x in looked]
                    if row[r["note_column"]]:
                        why[y][row["program_code"]] = row[r["note_column"]]
                    if row[r["ours_column"]] == "yes":
                        ours[y][row["program_code"]] = True
            for c, ys in name_of.items():
                for y in ys:
                    if c not in lookup[y]:
                        raise SystemExit(f"{r['lookup_file']}: {c} has no place in {y}")
            lens.update(lookup=lookup, notes_by_code=why, ours=ours)
            if r["restate"] == "latest":
                ry = max(YEARS)
                gone = sorted(c for c, ys in name_of.items() if ry not in ys)
                lens["restated"] = {
                    "year": ry, "id": f"{r['lens']}@{ry}", "missing": f"Not in the {ry} structure",
                    "lookup": lookup[ry],
                    "program": {c: display["program"].get(ys[ry], ys[ry]) for c, ys in name_of.items() if ry in ys},
                    "gone": [{"code": c, "names": sorted(set(name_of[c].values())), "years": sorted(name_of[c])} for c in gone],
                    "moves": [{"year": int(m["year"]), "service": m["service"], "from": m["from_program"], "to": m["to_program"]}
                              for m in mread("program-scope-changes.csv") if approved(m)]}
                files.add("program-scope-changes.csv")
                # An area with two names, one after the other, under one code: a rename, not a move (cbrief-071)
                named = defaultdict(dict)
                for a in mread("codes.org-areas.csv"):
                    if approved(a):
                        named[a["code"]].update({y: a["name"] for y in span(a["years"])})
                column = next(x["column"] for x in looked if x["lookup_column"] == "area")
                lens["restated"]["renamed"] = [
                    {"column": column, "names": [{"name": n, "years": sorted(y for y in ys if ys[y] == n)} for n in dict.fromkeys(ys[y] for y in sorted(ys))]}
                    for ys in named.values() if len(set(ys.values())) > 1]
                files.add("codes.org-areas.csv")
            elif r["restate"]:
                raise SystemExit(f"lenses.csv: {r['lens']}: unknown restate {r['restate']!r}")
        groupings = [g for g in mread("lens-groupings.csv") if g["lens"] == r["lens"]]
        if groupings:
            if r["lookup_file"] or lv:
                raise SystemExit(f"lenses.csv: {r['lens']} has groupings (lens-groupings.csv), so its own lookup file and levels must be blank")
            out += grouping_variants(r, groupings, notes.get(r["lens"], []), files)
            continue
        out.append(lens)
    return out, files


# The label of a placeholder service code with no place in a grouping: it has only $0 rows in that year
# (as ai-scripts/check_function_groupings.py skips it), and so holds nothing at any level
NOT_PLACED = "Not placed: $0 placeholders"
NOT_PLACED_NOTE = "A placeholder with $0 only in the City's detailed budget for this year. It has no place in this grouping."


def grouping_variants(r, groupings, notes, files):
    """A lens with groupings (mappings/lens-groupings.csv) gives one lens for each grouping, with that grouping's
    levels (lens-grouping-levels.csv) and its lookup file by its key and year: the default grouping keeps the lens's
    id, and each other one gets "lens.grouping". The dashboard offers the lens once, with a choice of grouping where
    there are two or more. Adding a grouping needs no code."""
    files |= {"lens-groupings.csv", "lens-grouping-levels.csv", "codes.services.csv"}
    glevels = defaultdict(list)
    for x in mread("lens-grouping-levels.csv"):
        if x["lens"] == r["lens"]:
            if not approved(x):
                raise SystemExit(f"lens-grouping-levels.csv: {x['lens']} {x['grouping']} {x['column']} is {x['status']!r}")
            glevels[x["grouping"]].append((int(x["position"]), x))
    groupings = [g for g in groupings if approved(g) or print(f"lens-groupings.csv: {g['lens']} {g['grouping']} is {g['status']!r}; left out")]
    groupings.sort(key=lambda g: int(g["order"]))
    if [g["default"] for g in groupings].count("yes") != 1:
        raise SystemExit(f"lens-groupings.csv: {r['lens']} needs exactly one default grouping")
    out = []
    for g in groupings:
        name = f"{r['lens']} {g['grouping']}"
        lv = [x for _, x in sorted(glevels[g["grouping"]], key=lambda t: t[0])]
        if [p for p, _ in sorted(glevels[g["grouping"]], key=lambda t: t[0])] != list(range(1, len(lv) + 1)) or not lv:
            raise SystemExit(f"lens-grouping-levels.csv: the positions of {name} aren't 1 to {len(lv)}")
        looked = [x for x in lv if x["lookup_column"]]
        if not looked or lv[:len(looked)] != looked:
            raise SystemExit(f"lens-grouping-levels.csv: {name}: the levels from a lookup must come first")
        key_level = {"program_code": "program", "service_code": "service"}.get(g["key"])
        rest = [x["column"] for x in lv[len(looked):]]
        if key_level is None or key_level not in rest or any(c not in ("program", "service") for c in rest[:rest.index(key_level)]):
            raise SystemExit(f"lens-grouping-levels.csv: {name}: the key {g['key']!r} needs its level ({key_level}) after the "
                             f"looked-up levels, with only the program before it")
        for x in lv:
            if (x["column"] in LABELLED) == bool(x["lookup_column"]):
                raise SystemExit(f"lens-grouping-levels.csv: {name} {x['column']}: a row column, or a new column from a lookup")
        files.add(g["lookup_file"])
        lookup, ours, why = defaultdict(dict), defaultdict(dict), defaultdict(dict)
        for i, row in enumerate(mread(g["lookup_file"]), start=2):
            if not approved(row):
                raise SystemExit(f"{g['lookup_file']} line {i}: status is {row['status']!r}")
            code = row[g["key"]]
            for y in span(row["years"]):
                if code in lookup[y]:
                    raise SystemExit(f"{g['lookup_file']} line {i}: {code} is placed twice in {y}")
                place = [row[x["lookup_column"]] for x in looked]
                if not all(place) or NOT_PLACED in place:
                    raise SystemExit(f"{g['lookup_file']} line {i}: {code} has a blank level in {y}")
                lookup[y][code] = place
                # Only our own placements are marked: every row of a grouping file gives a reason
                if row[g["ours_column"]] == "yes":
                    ours[y][code] = True
                    why[y][code] = row[g["note_column"]]
        out.append({"id": r["lens"] if g["default"] == "yes" else f"{r['lens']}.{g['grouping']}",
                    "label": r["label"], "in_sentence": r["in_sentence"],
                    "base": r["lens"], "grouping": g["grouping"], "grouping_label": g["label"],
                    "grouping_default": g["default"] == "yes", "grouping_source": g["source"],
                    "key": g["key"], "key_level": key_level,
                    "levels": [{"column": x["column"], "name": x["name"], "lookup": bool(x["lookup_column"])} for x in lv],
                    "notes": notes, "lookup": lookup, "notes_by_code": why, "ours": ours, "not_placed": defaultdict(list)})
    return out


def filters(name_of):
    """The approved filters: their values, and each program code's value by year. Unlisted codes take the default."""
    files = {"filters.csv", "program-filters.csv"}
    defs = defaultdict(list)
    for r in mread("filters.csv"):
        defs[r["filter"]].append(r)
    given = defaultdict(lambda: defaultdict(dict))
    held = set()
    for r in mread("program-filters.csv"):
        if not approved(r):
            held.add(r["filter"])
        for y in span(r["years"]):
            given[r["filter"]][y][r["program_code"]] = r["value"]
    out = []
    for f, rows in defs.items():
        if f in held or not all(approved(r) for r in rows):
            print(f"filters: {f!r} isn't approved yet; left out")
            continue
        out.append({"id": f, "name": rows[0]["name"],
                    "values": [{"value": r["value"], "label": r["label"], "note": r["note"], "source": r["source"],
                                "default": r["default"] == "yes"} for r in rows],
                    "by_year": given[f]})
    return out, files


def moves(name_of, display, level_tables):
    """The services that moved between programs (program-scope-changes.csv), for the notes on them: the names in use
    in the year before and in the year of the move, and the service's expenses in each."""
    out = []
    for i, m in enumerate(mread("program-scope-changes.csv"), start=2):
        if not approved(m):
            continue
        y, a, b = int(m["year"]), m["from_code"], m["to_code"]
        where = f"program-scope-changes.csv line {i} ({m['service']}, {y})"
        code = level_tables[y]["service"].get((b, m["service"]))
        if code is None:
            raise SystemExit(f"{where}: {b} has no service of that name in {y}")
        found = {}
        for yy, here, other in ((y - 1, a, b), (y, b, a)):
            rows = {pc: [r for r in read(f"output/{yy}.normalized-budget.csv")
                         if r["program"].strip() == name_of[pc].get(yy) and level_tables[yy]["service"].get((pc, r["service"])) == code]
                    for pc in (here, other)}
            by_name = defaultdict(D)
            for r in rows[here]:
                by_name[r["service"]] += D(r["amount"]) if r["adj_type"] == "expense" else D(0)
            # The year before, all of it is in the old program. In the year of the move part of it can stay there.
            if not by_name or yy < y and any(D(r["amount"]) != 0 for r in rows[other]):
                raise SystemExit(f"{where}: {code} in {yy}: {len(rows[here])} rows in {here}, {len(rows[other])} in {other}")
            # Where the year has two names for it (S185 in 2020, with 3 rows under its old one), the one with the money
            found[yy] = (max(by_name, key=lambda n: abs(by_name[n])), sum(by_name.values(), D(0)),
                         sum((D(r["amount"]) for r in rows[other] if r["adj_type"] == "expense"), D(0)))
        out.append({"year": y, "service": code, "from": a, "to": b,
                    "old_service": display["service"].get(found[y - 1][0], found[y - 1][0]),
                    "new_service": display["service"].get(found[y][0], found[y][0]),
                    "from_name": display["program"].get(name_of[a][y - 1], name_of[a][y - 1]),
                    "to_name": display["program"].get(name_of[b][y], name_of[b][y]),
                    "stay_name": display["program"].get(name_of[a].get(y), name_of[a].get(y)),
                    "before": float(found[y - 1][1]), "after": float(found[y][1]), "stayed": float(found[y][2])})
    return out


def display_labels():
    """The table of display labels: {column: {published label: display label}}, and its years."""
    table, years = defaultdict(dict), {}
    for r in mread("display-labels.csv"):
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


def prefixes(place, code):
    """A code's places under a lens, one for each looked-up level from the top, and last the code itself:
    ("Agencies",), ("Agencies", "Other agencies"), ("Agencies", "Other agencies", ""), (..., "P20")."""
    full = tuple(place) + (code,)
    return [full[:i] for i in range(1, len(full) + 1)]


def restated_place(R, code):
    """A code's place in the last year's structure; a code with no place there goes under the "missing" label at every level."""
    return R["lookup"][code] if code in R["lookup"] else [R["missing"]] * len(next(iter(R["lookup"].values())))


def export_year(y, table, years, code_of, name_of, lens_list, filter_list, codes, code_info):
    rows = list(read(f"output/{y}.normalized-budget.csv"))
    labels = {c: {} for c in LABELLED}
    out = []
    sums = defaultdict(D)
    under = defaultdict(D)    # (filter, value, type, line)
    placed = defaultdict(D)   # (lens, place, type, line): the place is the looked-up levels from the top, as far as each goes, then the code
    counts = defaultdict(int)
    by_code = defaultdict(D)  # (level, code)
    with_activities = set(activity_services())
    for r in rows:
        code = code_of.get((y, r["program"].strip()))
        if code is None:
            raise SystemExit(f"{y}: row {r['source_row']} {r['program']!r} has no program code")
        v = dict(r, type=r["adj_type"], line=line_of(r), program_code=code)
        for lv, col in CODED.items():
            k = (code, r["service"]) if lv == "service" else (v["service_code"], r[lv]) if lv == "activity" else (r["expense_revenue"], r[lv])
            if lv == "activity" and k[0] not in with_activities:
                v[col] = ""
                continue
            if k not in codes[lv]:
                raise SystemExit(f"{y}: row {r['source_row']} {k} has no {lv} code (ai-scripts/check_codes.py --level {lv})")
            v[col] = codes[lv][k]
        a = D(r["amount"])
        for lv, col in CODED.items():
            by_code[lv, v[col]] += a
        for L in lens_list:
            if "lookup" in L:
                kc = v[L.get("key", "program_code")]
                place = L["lookup"][y].get(kc)
                if place is None and "not_placed" in L and a == 0:
                    # A $0 row of a code the grouping doesn't place: under NOT_PLACED, at every looked-up level
                    place = L["lookup"][y][kc] = [NOT_PLACED] * sum(x["lookup"] for x in L["levels"])
                    L["not_placed"][y].append(kc)
                    L["notes_by_code"][y][kc] = NOT_PLACED_NOTE
                elif place is None or kc in L.get("not_placed", {}).get(y, ()) and a != 0:
                    raise SystemExit(f"{y}: row {r['source_row']}: {kc} has no place in the {L['label']} lens"
                                     + (f" ({L['grouping_label']}), and holds money" if "grouping" in L else ""))
                for p in prefixes(place, kc):
                    placed[L["id"], p, v["type"], v["line"]] += a
                if "restated" in L:
                    R = L["restated"]
                    for p in prefixes(restated_place(R, code), code):
                        placed[R["id"], p, v["type"], v["line"]] += a
        for F in filter_list:
            dflt = next(x["value"] for x in F["values"] if x["default"])
            val = F["by_year"].get(y, {}).get(code, dflt)
            under[F["id"], val, v["type"], v["line"]] += a
            counts[F["id"], val] += 1
        rec = []
        for c in LABELLED:
            d = labels[c]
            rec.append(d.setdefault(v[c], len(d)))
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
    balance = next(int(s["rows"]) for s in st if s["item"] == "Balance")
    if len(out) != balance:
        raise SystemExit(f"{y}: {len(out)} rows, but the statement's balance counts {balance}")

    # Each lens's places, added up a second way: from the lookup's codes to their published names
    # (codes.programs.csv), then the rows with those names. Each row must fall in exactly one place,
    # at every looked-up level (group, then area, then agency) and at the code itself.
    for L in lens_list:
        if "lookup" not in L:
            continue
        if L.get("key") == "service_code":
            # By service: from each code to its program's and service's published names, then the rows with those names
            names = defaultdict(set)
            for (pc, service), sc in codes["service"].items():
                if sc in L["lookup"][y]:   # a code with no rows this year has no place, and no rows to find
                    names[name_of[pc][y], service].add((tuple(L["lookup"][y][sc]), sc))
            again, n = defaultdict(D), 0
            for r in rows:
                for full, c in names.get((r["program"].strip(), r["service"]), ()):
                    for p in prefixes(full, c):
                        again[p, r["adj_type"], line_of(r)] += D(r["amount"])
                    n += 1
            first = {k[1:]: v for k, v in placed.items() if k[0] == L["id"]}
            wrong = sorted(k for k in set(first) | set(again) if first.get(k, D(0)) != again.get(k, D(0)))
            if n != len(rows) or wrong:
                raise SystemExit(f"{y}: under {L['id']}, found again by published names: {n} rows of {len(rows)}; "
                                 f"{len(wrong)} places differ, such as: {[(k, first.get(k), again.get(k)) for k in wrong[:5]]}")
            continue
        ways = [(L["id"], lambda c: L["lookup"][y][c])]
        if "restated" in L:
            R = L["restated"]
            ways.append((R["id"], lambda c: restated_place(R, c)))
        for g, place in ways:
            names = defaultdict(set)
            for c, ys in name_of.items():
                # A grouping by program has no place for a code with no rows (the 2021 filler rows)
                if y in ys and ("grouping" not in L or c in L["lookup"][y]):
                    names[ys[y]].add((tuple(place(c)), c))
            again, n = defaultdict(D), 0
            for r in rows:
                for full, c in names.get(r["program"].strip(), ()):
                    for p in prefixes(full, c):
                        again[p, r["adj_type"], line_of(r)] += D(r["amount"])
                    n += 1
            first = {k[1:]: v for k, v in placed.items() if k[0] == g}
            wrong = sorted(k for k in set(first) | set(again) if first.get(k, D(0)) != again.get(k, D(0)))
            if n != len(rows) or wrong:
                raise SystemExit(f"{y}: under {g}, found again by published name: {n} rows of {len(rows)}; "
                                 f"{len(wrong)} places differ, such as: {[(k, first.get(k), again.get(k)) for k in wrong[:5]]}")
    # The rows given a filter value are those of the programs listed for it, found again by published name
    for F in filter_list:
        listed = F["by_year"].get(y, {})
        for val in {x["value"] for x in F["values"] if not x["default"]}:
            names = {name_of[c][y] for c, v in listed.items() if v == val}
            again = [r for r in rows if r["program"].strip() in names]
            total = sum((D(r["amount"]) for r in again), D(0))
            got = sum((v for (g2, x, _, _), v in under.items() if g2 == F["id"] and x == val), D(0))
            if len(again) != counts[F["id"], val] or total != got:
                raise SystemExit(f"{y}: filter {F['id']} {val}: {counts[F['id'], val]} rows, {got}, "
                                 f"but the listed programs have {len(again)} rows, {total}")
        if sum(n for (f, _), n in counts.items() if f == F["id"]) != len(rows):
            raise SystemExit(f"{y}: filter {F['id']} doesn't give every row one value")

    # Each coded level's codes add up to the year's total, and the hidden codes (placeholders, filler) hold $0 only
    total = sum(sums[t, ""] for t in ("revenue", "expense", "transfer"))
    for lv in CODED:
        if sum(a for (l2, _), a in by_code.items() if l2 == lv) != total:
            raise SystemExit(f"{y}: the {lv} codes don't add up to the year's total")
    money_hidden = [(lv, c, a) for (lv, c), a in by_code.items() if c and code_info[lv][c].get("hidden") and a != 0]
    if money_hidden:
        raise SystemExit(f"{y}: hidden codes hold money: {money_hidden}")

    changed = check_display(y, {c: d for c, d in labels.items() if c not in ("program_code", *CODED.values())}, table, years)
    data = {"year": y, "produced_on": produced, "columns": COLUMNS,
            "labels": {c: list(d) for c, d in labels.items()}, "rows": out}
    (OUT / f"year-{y}.json").write_text(json.dumps(data, separators=(",", ":"), ensure_ascii=False))
    byf = {(f, x): (counts[f, x], sum((v for (g2, x2, t, _), v in under.items() if g2 == f and x2 == x and t == "expense"), D(0)))
           for f, x in counts}
    return len(out), sums, st, changed, byf, set(labels["program_code"]), {lv: len([x for x in labels[c] if x]) for lv, c in CODED.items()}


def staffing(with_rows):
    """output/staffing.csv by year and code, as the dashboard reads it. See the docstring."""
    notes, at = [], {}

    def note(t):
        if not t:
            return -1
        if t not in at:
            at[t] = len(notes)
            notes.append(t)
        return at[t]

    num = lambda v: float(v) if v else None
    by_year, produced = {}, set()
    for r in read("output/staffing.csv"):
        y = int(r["year"])
        if r["code"] not in with_rows[y]:
            raise SystemExit(f"output/staffing.csv: {r['code']} has no rows in {y}")
        by_year.setdefault(str(y), {})[r["code"]] = {
            "n": num(r["operating_positions"]), "source": r["count_source"], "method": r["count_method"],
            "note": note(r["count_note"]), "pay": num(r["pay"]), "off": num(r["capital_recoveries_off_pay"]),
            "support": num(r["support"]), "ppp": num(r["pay_per_position"]), "spp": num(r["support_per_position"]),
            "measure": r["measure"] == "yes", "in_totals": r["in_group_totals"] == "yes",
            "mnote": note(r["measure_note"]), "sources": r["sources"]}
        produced.add(r["produced_on"])
    return {"file": "output/staffing.csv", "produced_on": max(produced), "notes": notes, "by_year": by_year}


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
    global OUT, MAPPINGS
    if "--out" in sys.argv:
        OUT = Path(sys.argv[sys.argv.index("--out") + 1]).resolve()
    if "--mappings" in sys.argv:
        MAPPINGS = Path(sys.argv[sys.argv.index("--mappings") + 1]).resolve()
    sys.path.insert(0, str(repo / "scripts"))
    sys.path.insert(0, str(repo / "ai-scripts"))
    import check_organization
    check_organization.MAPPINGS = MAPPINGS
    check_organization.check()
    staffed = {r["year"] for r in read("output/staffing.csv")}
    missing = [str(y) for y in YEARS if str(y) not in staffed]
    if missing:
        raise SystemExit(f"output/staffing.csv has no rows for {', '.join(missing)}")
    import check_about
    check_about.check()
    OUT.mkdir(parents=True, exist_ok=True)
    idx = {int(r["year"]): D(r["index_2002_100"]) for r in read("data/summaries/toronto.price-index.csv")}
    pop = {int(r["year"]): int(r["population"]) for r in read("data/summaries/toronto.population.csv")}
    est = []
    if 2026 in idx:
        raise SystemExit("The 2026 price index is published: take out the estimate here, in about.md and in support.ts's notes")
    idx[2026] = idx[2025] * GROWTH_2026
    est.append("The 2026 price index isn't published yet: 2% inflation over 2025 is assumed, as on the front page.")
    if 2026 in pop:
        raise SystemExit("The 2026 population is published: take out the estimate here, in about.md and in support.ts's notes")
    pop[2026] = pop[2025]
    est.append("The 2026 population isn't published yet: the 2025 figure is used.")
    rev = {}
    for r in read("data/products/revisions.csv"):
        if r["published_on"] and int(r["revision"]) > rev.get(int(r["year"]), 0):
            rev[int(r["year"])] = int(r["revision"])
    links = front_page_links()
    table, years = display_labels()
    code_of, name_of = program_codes()
    lens_list, lens_files = lenses(name_of, table)
    filter_list, filter_files = filters(name_of)
    notes, waiting = trend_notes()
    level_tables, code_info = level_codes()
    statements, with_rows = {}, {}
    for y in YEARS:
        n, sums, st, changed, byf, codes, used = export_year(y, table, years, code_of, name_of, lens_list, filter_list,
                                                           level_tables[y], code_info)
        with_rows[y] = codes
        statements[y] = [{"section": s["section"], "item": s["item"], "group": s["group"],
                          "amount": float(s["amount"]), "rows": int(s["rows"])} for s in st]
        print(f"{y}: {n} rows, revenues {-sums['revenue', '']/1000000:,.1f}M, expenses {sums['expense', '']/1000000:,.1f}M,"
              f" transfers {sums['transfer', '']/1000000:,.1f}M; matches the statement; {changed} labels shown differently")
        print(f"  every row has a code at each coded level (activities: every row of the services with activity codes), and they add up to the total: "
              + ", ".join(f"{k} codes {v}" for k, v in used.items()))
        lens_names = ", ".join(L["label"] + (f" ({L['grouping_label']})" if "grouping" in L else "")
                               + (" (also in the last year's structure)" if "restated" in L else "") for L in lens_list if "lookup" in L)
        for L in lens_list:
            if L.get("not_placed", {}).get(y):
                print(f"  {L['label']} ({L['grouping_label']}): {len(L['not_placed'][y])} codes with $0 only and no place, "
                      f"under {NOT_PLACED!r}: {', '.join(sorted(L['not_placed'][y]))}")
        print(f"  every row has a program code; {lens_names} add up again by published name, at every looked-up level and for each code; "
              + "; ".join(f"{f} {x}: {k:,} rows, expenses {e/1000000:,.1f}M" for (f, x), (k, e) in sorted(byf.items())))
    # The units with no place in the last year's structure, listed only for the years they have rows in
    # (the 2021 filler rows, code P00, are left out of output/, so they aren't listed)
    for L in lens_list:
        if "restated" in L:
            R = L["restated"]
            R["gone"] = [{"code": g["code"], "names": sorted({name_of[g["code"]][y] for y in ys}), "years": ys}
                         for g in R["gone"] if (ys := [y for y in g["years"] if g["code"] in with_rows[y]])]
    # Every line a note names is a line of the statement in one of the note's years: a renamed line would leave its note behind
    for n in notes:
        there = {s["group"] or s["item"] for y in n["years"] for s in statements[y]}
        lost = [x for x in n["lines"] + n["below"] if x not in there]
        if lost:
            raise SystemExit(f"trend-notes.csv: {n['id']} names {lost}, not a line of the statement in {n['years'][0]} to {n['years'][-1]}")
    common = {"years": list(YEARS), "base_year": 2026, "statement_base": "City of Toronto budgets",
              "price_index": {y: float(idx[y]) for y in YEARS}, "population": {y: pop[y] for y in YEARS},
              "estimates": est, "trend_notes": notes, "revision": rev, "links": links, "statements": statements,
              "display": table, "codes": code_info, "staffing": staffing(with_rows),
              "corporate_accounts": corporate_accounts(with_rows), "book_net": book_net(with_rows),
              "moves": moves(name_of, table, level_tables)}
    (OUT / "common.json").write_text(json.dumps(common, indent=1, ensure_ascii=False))
    print("common.json: corporate accounts, from program-organization.csv: "
          + "; ".join(f"{y} {', '.join(v)}" for y, v in common["corporate_accounts"].items()))
    print("common.json: programs checked against the budget book, from program-book-net.csv: "
          + ", ".join(f"{y} {len(v)}" for y, v in common["book_net"].items()))
    st = common["staffing"]
    print(f"common.json: staffing from {st['file']} ({st['produced_on']}), "
          + ", ".join(f"{y} {len(c)} codes" for y, c in st["by_year"].items()))
    print("common.json: services that moved between programs, from program-scope-changes.csv:")
    for m in common["moves"]:
        print(f"  {m['year']} {m['service']} {m['old_service']}{'' if m['old_service'] == m['new_service'] else ' > ' + m['new_service']}: "
              f"{m['from']} {m['from_name']} ({m['before']/1000000:,.1f}M) > {m['to']} {m['to_name']} ({m['after']/1000000:,.1f}M)"
              + (f"; {m['stayed']/1000000:,.1f}M stayed" if m["stayed"] else ""))
    as_of = groupings_as_of(lens_files | filter_files)
    (OUT / "lenses.json").write_text(json.dumps({"groupings_as_of": as_of, "lenses": lens_list, "filters": filter_list},
                                                indent=1, ensure_ascii=False))
    print(f"lenses.json: {', '.join(L['label'] + (f' ({L["grouping_label"]})' if 'grouping' in L else '') for L in lens_list)}; filters: {', '.join(F['name'] for F in filter_list) or 'none'}; "
          f"groupings as of {as_of['date']}{'' if as_of['complete'] else ' (some files not committed: ' + ', '.join(f for f, d in as_of['files'].items() if not d[:1].isdigit()) + ')'}")
    print(f"common.json: {len(notes)} notes on years that can't be compared ({sum(n['kind'] == 'break' for n in notes)} breaks, "
          f"{sum(n['kind'] == 'period' for n in notes)} periods)" + (f"; waiting for Henrik: {'; '.join(waiting)}" if waiting else ""))
    import export_support
    export_support.write(OUT, MAPPINGS)
    for f in sorted(OUT.iterdir()):
        print(f"{f.name}: {f.stat().st_size/1e6:.2f} MB")


if __name__ == "__main__":
    main()
