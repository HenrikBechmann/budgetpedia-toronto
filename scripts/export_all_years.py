"""Put all eight years, 2019 to 2026, in one table, zipped with its guide, prices, population,
notes, and the services that moved between programs.

    .venv/bin/python scripts/export_all_years.py            # build, check, then replace the zip if anything changed
    .venv/bin/python scripts/export_all_years.py --check    # check the zip that is there, and change nothing

Reads output/{year}.normalized-budget.csv, the code tables, trend-notes.csv and program-scope-changes.csv in mappings/,
the price index and population in data/summaries/, and docs/2019-2026-all-years-table.md. Writes output/2019-2026.normalized-budget.zip:

- 2019-2026.normalized-budget.csv: every row of the eight yearly files, in their order, with their columns
  unchanged except produced_on. It adds a code and one steady name for each program, service, category and
  sub-category, the statement line that the row belongs to, and a code for its activity (activity_code, last but one,
  so that the columns before it stay where they were), which is empty for services with no activity codes (cbrief-062).
- 2019-2026.prices-and-population.csv: the two 2026 figures aren't published, so they are estimates, marked as such.
- 2019-2026.notes-on-years.csv: the approved notes on years that can't be compared. Its measures column names the
  only dashboard measures that a note is for; empty means all of them (cbrief-055).
- 2019-2026.services-that-moved.csv: the approved list of services that moved between programs, with the same columns
  and rows as mappings/program-scope-changes.csv.
- guide.md: the guide, with its links made absolute.

The lookups come from export_dashboard.py and check_codes.py, so the table and the dashboard use the same codes,
names, notes and estimates. A code's name is its display name in the latest year it has.

Each CSV's produced_on is its own date. It changes only when that file's contents change. The zip has a fixed file
order and fixed timestamps, so the same contents give the same bytes.

Checks, on the files read back from the finished zip. Any failure stops the script and leaves the old zip alone:
 1. each year has as many rows as its yearly file;
 2. every value in the columns kept is the same text as in the yearly file, row by row, in order;
 3. each year adds up to zero within a dollar;
 4. the published rows are the City's rows in working/, by row number, label and amount to the cent. The only ones
    missing are the 2021 filler rows, which hold $0;
 5. every row has all four codes and names, each code has one name, and the name is right for the code.
    Every row of a service in codes.activities.csv has the right activity code, and no other row has one;
 6. adding up statement_line gives every line of each statement.csv, in dollars to the cent and in rows, with no
    line left over on either side, and the operating surplus and balance;
 7. no two rows have the same year, source_row, entry_id and entry_line;
 8. the guide: every figure in it is worked out again from the table in the zip, with the steps that the guide
    gives, and it has no number that isn't one of those or listed in PLAIN_NUMBERS. It explains every column;
 9. the prices, population, notes and moves are the ones in data/summaries/ and mappings/;
10. each move is in the table: the service is under the new program in its year, and was under the old one the year
    before, with the same service code. Any exception is in ANOTHER_CODE, and the guide has to explain it. There is
    none now: the one there was, Facilities Management in 2026, wasn't a move, and left the list (cbrief-055).
"""
import csv
import io
import re
import sys
import zipfile
from collections import Counter, defaultdict
from datetime import date
from decimal import ROUND_HALF_UP, Decimal as D
from pathlib import Path
from urllib.parse import quote, unquote

ROOT = Path(__file__).resolve().parent.parent
sys.path[:0] = [str(ROOT / "scripts"), str(ROOT / "ai-scripts")]
import check_codes  # noqa: E402
import export_dashboard as dashboard  # noqa: E402

YEARS = list(dashboard.YEARS)
SPAN = f"{YEARS[0]}-{YEARS[-1]}"
ZIP = ROOT / f"output/{SPAN}.normalized-budget.zip"
GUIDE = ROOT / f"docs/{SPAN}-all-years-table.md"
TABLE, PRICES, NOTES, MOVES, GUIDE_COPY = (f"{SPAN}.normalized-budget.csv", f"{SPAN}.prices-and-population.csv",
                                           f"{SPAN}.notes-on-years.csv", f"{SPAN}.services-that-moved.csv", "guide.md")
BLOB = "https://github.com/HenrikBechmann/budgetpedia-toronto/blob/main/"

LEVELS = ["program", "service", "category", "sub_category"]
ADDED = [f"{lv}_{x}" for lv in LEVELS for x in ("code", "name")] + ["statement_line", "activity_code"]
COLUMNS = (["year"] + ADDED[:-2]
           + ["program", "service", "activity", "expense_revenue", "category", "sub_category", "commitment_item", "amount"]
           + ["row_kind", "entry_id", "entry_line", "adj_type", "statement_line", "adj_category", "group", "is_offset",
              "flag", "rule_id", "group_rule_id"]
           + ["source_file", "source_sheet", "source_row", "activity_code", "produced_on"])
CENT = D("0.01")


def rows_of(path):
    with open(ROOT / path, encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


# ---- Building the files ----

def table_rows():
    code_of, _ = dashboard.program_codes()
    tables, info = dashboard.level_codes()
    with_activities = set(dashboard.activity_services())
    out = []
    for y in YEARS:
        programs = {name: c for (year, name), c in code_of.items() if year == y}
        source = rows_of(f"output/{y}.normalized-budget.csv")
        if set(source[0]) != set(COLUMNS) - set(ADDED):
            raise SystemExit(f"output/{y}.normalized-budget.csv has other columns than expected: {list(source[0])}")
        for r in source:
            codes = {"program": programs.get(r["program"])}
            for lv in LEVELS[1:]:
                codes[lv] = tables[y][lv].get(check_codes.key_of(lv, r, programs))
            activity = tables[y]["activity"].get((codes["service"], r["activity"])) if codes["service"] in with_activities else ""
            missing = [lv for lv, c in [*codes.items(), ("activity", activity)] if c is None]
            if missing:
                raise SystemExit(f"{y} row {r['source_row'] or r['entry_id']}: no code for its {missing}")
            new = dict(r, statement_line=dashboard.line_of(r), activity_code=activity)
            for lv, c in codes.items():
                new[f"{lv}_code"], new[f"{lv}_name"] = c, info[lv][c]["name"]
            out.append(new)
    return COLUMNS, out


def price_rows():
    prices = {int(r["year"]): r for r in rows_of("data/summaries/toronto.price-index.csv")}
    people = {int(r["year"]): r for r in rows_of("data/summaries/toronto.population.csv")}
    out = []
    for y in YEARS:
        r = {"year": str(y)}
        p, last = prices.get(y), prices[max(prices)]
        if not p and y != 2026 or not people.get(y) and y != 2026:
            raise SystemExit(f"No price index or population for {y}, and no agreed way to estimate it")
        r["price_index_2002_100"] = p["index_2002_100"] if p else str(D(prices[y - 1]["index_2002_100"]) * dashboard.GROWTH_2026)
        r["price_index_area"] = last["area"]
        r["price_index_is_our_estimate"] = "no" if p else "yes"
        r["price_index_note"] = "" if p else f"not published yet: {(dashboard.GROWTH_2026 - 1) * 100:.0f}% over {y - 1} is assumed"
        r["price_index_source_file"] = (p or prices[y - 1])["source_file"]
        q = people.get(y)
        s = q or people[y - 1]
        r["population"], r["population_area"] = s["population"], s["area"]
        r["population_is_our_estimate"] = "no" if q else "yes"
        r["population_note"] = f"Statistics Canada: {q['estimate_status']}" if q else f"not published yet: the {y - 1} figure is used"
        r["population_source_file"] = s["source_file"]
        out.append(r)
    return list(out[0]) + ["produced_on"], out


def note_rows():
    notes, waiting = dashboard.trend_notes()
    if waiting:
        print(f"trend-notes.csv: not approved yet: {'; '.join(waiting)}")
    out = [{"note_id": n["id"], "kind": n["kind"], "years": f"{n['years'][0]}-{n['years'][-1]}",
            "statement_lines": "|".join(n["lines"] + n["below"]), "codes": "|".join(n["codes"]),
            "text": n["text"], "source": n["source"], "measures": "|".join(n.get("measures", []))} for n in notes]
    return list(out[0]) + ["produced_on"], out


def move_rows():
    moves = rows_of("mappings/program-scope-changes.csv")
    waiting = [f"{m['year']} {m['service']}" for m in moves if not m["status"].startswith("approved")]
    if waiting:
        raise SystemExit(f"program-scope-changes.csv: not approved yet: {'; '.join(waiting)}")
    return list(moves[0]) + ["produced_on"], moves


def guide_text():
    """The guide with its links made absolute, for the copy in the zip."""
    def absolute(m):
        target = m[1]
        if re.match(r"https?://|#|mailto:", target):
            return m[0]
        path, _, anchor = target.partition("#")
        full = (GUIDE.parent / unquote(path)).resolve()
        if not full.exists() and full != ZIP:
            raise SystemExit(f"{GUIDE.name}: the link {target} goes nowhere")
        return f"]({BLOB}{quote(full.relative_to(ROOT).as_posix())}{'#' + anchor if anchor else ''})"
    return re.sub(r"\]\(([^)\s]+)\)", absolute, GUIDE.read_text(encoding="utf-8"))


def as_csv(columns, rows, old):
    """The file as bytes, with the old date if nothing else has changed since the old zip."""
    kept = [c for c in columns if c != "produced_on"]
    when = date.today().isoformat()
    if old:
        before = read_csv(old)
        same = list(before[0]) == columns and [[r[c] for c in kept] for r in before] == [[r[c] for c in kept] for r in rows]
        if same:
            when = before[0]["produced_on"]
    f = io.StringIO(newline="")
    w = csv.DictWriter(f, columns, lineterminator="\n")
    w.writeheader()
    w.writerows({**{c: r[c] for c in kept}, "produced_on": when} for r in rows)
    return f.getvalue().encode("utf-8-sig")


def read_csv(data):
    return list(csv.DictReader(io.StringIO(data.decode("utf-8-sig"), newline="")))


def unzip(path):
    with zipfile.ZipFile(path) as z:
        return {n: z.read(n) for n in z.namelist()}


def build():
    old = unzip(ZIP) if ZIP.exists() else {}
    files = {name: as_csv(*make(), old.get(name)) for name, make in (
        (TABLE, table_rows), (PRICES, price_rows), (NOTES, note_rows), (MOVES, move_rows))}
    files = {GUIDE_COPY: guide_text().encode("utf-8"), **files}
    f = io.BytesIO()
    with zipfile.ZipFile(f, "w") as z:
        for name, data in files.items():
            i = zipfile.ZipInfo(name, (1980, 1, 1, 0, 0, 0))
            i.compress_type, i.create_system, i.external_attr = zipfile.ZIP_DEFLATED, 3, 0o644 << 16
            z.writestr(i, data, compresslevel=9)
    return f.getvalue()


# ---- The figures in the guide, worked out from the table as the guide says ----

def money(v):
    return f"{D(v).quantize(CENT, ROUND_HALF_UP):,}".replace("-", "−")


def millions(v):
    return f"${(D(v) / 1000000).quantize(D('0.1'), ROUND_HALF_UP):,} million"


SMALL = {1: "One", 2: "Two", 3: "Three", 4: "Four", 5: "Five", 6: "Six"}

# Numbers in the guide that aren't figures from the table: each is checked by reading, not by the script
PLAIN_NUMBERS = {"4.0", "100", "107"}

# Listed as a move, but the name under the new program is another service, with a code of its own. The guide has to
# say so, with a phrase in guide_figures. None now.
ANOTHER_CODE = set()


def guide_figures(rows, prices, notes, moves, size):
    """Every phrase of the guide that holds a figure, with the figure worked out again."""
    y26 = [r for r in rows if r["year"] == "2026"]
    add = lambda rs: sum((D(r["amount"]) for r in rs), D(0))
    n = lambda rs: f"{len(rs):,}"
    published = [r for r in rows if r["row_kind"] == "published"]
    pub26 = [r for r in y26 if r["row_kind"] == "published"]
    operating = [r for r in y26 if r["adj_type"] != "transfer"]
    fire = [r for r in rows if r["program_code"] == "P21" and r["adj_type"] == "expense"]
    fire19, fire26 = (add(r for r in fire if r["year"] == y) for y in ("2019", "2026"))
    city = {s: add(r for r in pub26 if r["expense_revenue"] == s) for s in ("Expenses", "Revenues")}
    price = {r["year"]: D(r["price_index_2002_100"]) for r in prices}
    people26 = D(next(r["population"] for r in prices if r["year"] == "2026"))
    labels = Counter(tuple(r[c] for c in COLUMNS[9:16]) for r in pub26)
    services = {r["service_code"]: r["service_name"] for r in rows}
    row107 = {r["entry_line"]: r for r in y26 if r["source_row"] == "107"}
    gaps = [-add(r for r in published if r["year"] == str(y)) for y in range(2022, 2027)]
    city_rows = {(str(y), r["source_row"]): r for y in YEARS for r in rows_of(f"working/{y}.operating-budget.csv")}
    ours = {(r["year"], r["source_row"]): r["amount"] for r in published}
    left_out = [r for k, r in city_rows.items() if k not in ours]
    rounded = sum(D(v) != D(city_rows[k]["amount"]) for k, v in ours.items())
    cost = lambda y, p, s=None: add(r for r in rows if r["year"] == y and r["program_code"] == p
                                    and r["adj_type"] == "expense" and s in (None, r["service_code"]))
    offsets = [r for r in rows if r["is_offset"] == "yes"]
    # Transportation Services' net budget for 2026, against 2025 as approved and as the 2026 book restates it
    roads = "Transportation Services"
    approved25 = next(D(r["net_budget"]) for r in rows_of("data/summaries/2019-2026.net-budgets.csv")
                      if r["year"] == "2025" and r["label"] == roads)
    book26 = next(r for r in rows_of("data/summaries/2026.net.csv") if r["item"] == roads)
    change = lambda old: ((D(book26["2026_budget"]) / D(old) - 1) * 100).quantize(D("0.1"), ROUND_HALF_UP)
    out = [
        f"is {change(approved25)}% more than the one approved for 2025, but {-change(book26['2025_budget'])}% less than the 2025 budget",
        f"lists {len(moves)} of these moves",
        f"went from {millions(cost('2021', 'P02'))} in 2021 to {millions(cost('2022', 'P02'))} in 2022",
        f"Social Housing System Management, with {millions(cost('2022', 'P02', 'S005'))} of expenses in 2022",
        f"only {millions(cost('2022', 'P02', 'S111'))} of its expenses are under Housing Secretariat in 2022, and "
        f"{millions(cost('2022', 'P42', 'S111'))} stayed",
        f"marks {n(offsets)} rows, and only {n([r for r in offsets if r['statement_line'] == 'Offsets'])} of them",
        f"in {n([r for r in rows if r['activity'].endswith(chr(160))])} rows from 2019 to 2023",
        f"**{n(rows)} rows**", f"{n(published)} rows are the City's", f"{len(rows) - len(published)} are ours",
        f"between {millions(min(gaps))} and {millions(max(gaps))}",
        f"operating surplus is ${money(-add(operating))}", f"The answer is {money(add(operating))}",
        f"The answer is {money(add(r for r in y26 if r['statement_line'] == 'Outsourcing'))}",
        f"The answer is {money(fire26)}",
        f"{money(city['Expenses'])} of expenses", f"{money(city['Revenues'])} of revenues",
        f"${money(add(r for r in pub26 if r['expense_revenue'] == 'Expenses' and r['program_code'] == 'P21'))}",
        f"{sum(k for k in labels.values() if k > 1):,} of the City's {n(pub26)} rows",
        f"have codes in {len({r['service_code'] for r in rows if r['activity_code']})} of them",
        f"{len(services)} services share {len(set(services.values()))} names",
        f"{millions(fire19)} in 2019", f"{price['2026'].normalize()} ÷ {price['2019'].normalize()}",
        f"{millions(fire19 * price['2026'] / price['2019'])} in 2026 dollars",
        f"${money(fire26)} divided by {people26:,} is ${money(fire26 / people26)} for each resident",
        f"assumes {((price['2026'] / price['2025'] - 1) * 100).normalize()}% inflation over 2025",
        f"about {size / 1e6:.0f} MB", f"left out {len(left_out):,} rows of the City's 2021 file",
        f"{SMALL[rounded]} amounts are rounded to the cent",
        f"{len(notes)} notes",
    ]
    for line, words in (("", "The City's row"), ("1", "Taken back out"), ("2", "Our estimate of the interest"),
                        ("3", "The rest, which repays debt")):
        r = row107[line]
        out.append(f"| `{r['row_kind']}` | {line + ' ' if line else ''}| {words} | {money(r['amount'])} | `{r['statement_line']}` |")
    revision = {}
    for r in rows_of("data/products/revisions.csv"):
        if r["published_on"]:
            revision[r["year"]] = max(int(r["revision"]), revision.get(r["year"], 0))
    for y in map(str, YEARS):
        mine = [r for r in rows if r["year"] == y]
        out.append(f"| {y} | {n(mine)} | {n([r for r in mine if r['row_kind'] == 'published'])} | "
                   f"{len([r for r in mine if r['row_kind'] != 'published'])} | {revision[y]} | [{y}]({y}-budget-restated.md) |")
    return out


def check_guide(guide, rows, prices, notes, moves, size):
    problems = []
    flat = re.sub(r"[ \t]+", " ", guide)
    left = flat
    for phrase in guide_figures(rows, prices, notes, moves, size):
        if phrase not in flat:
            problems.append(f"it doesn't have {phrase!r}")
        left = left.replace(phrase, " ")
    left = re.sub(r"\]\([^)]*\)|https?://\S+", " ", left)      # links
    left = re.sub(r"`[^`]*`|\[Table [\d-]+\]?|Table \d\d-\d\d-\d{4}-\d\d", " ", left)   # codes, file names, table numbers
    left = re.sub(r"\bJanuary \d+, 20\d\d|\bJuly 1\b|\bUTF-8\b|^\d\. ", " ", left, flags=re.M)   # dates, UTF-8 and numbered steps
    for m in re.finditer(r"\d[\d,]*(?:\.\d+)?", left):
        v = m[0].rstrip(",")
        if v not in PLAIN_NUMBERS and v not in map(str, YEARS):
            problems.append(f"it has a number that isn't worked out: …{left[max(0, m.start() - 40):m.end() + 20]!r}")
    if missing := {r["statement_line"] for r in rows if f"`{r['statement_line']}`" not in guide.split("## Every column")[-1]}:
        problems.append(f"it doesn't list the statement lines {sorted(missing)}")
    explained = {c for line in guide.split("## Every column")[-1].splitlines() if line.startswith("| `") for c in re.findall(r"`(\w+)`", line.split("|")[1])}
    if explained != set(COLUMNS):
        problems.append(f"its table of columns differs from the table's: {sorted(explained ^ set(COLUMNS))}")
    return problems


# ---- Checks ----

def check_moves(rows, moves):
    problems = []
    at = defaultdict(set)     # (year, program code, the City's label or our name for the service) -> service codes
    for r in rows:
        for name in (r["service"], r["service_name"]):
            at[r["year"], r["program_code"], name].add(r["service_code"])
    labels = {(r["year"], r["program_code"], r["service"]) for r in rows}
    held = {(r["year"], r["program_code"], r["service_code"]) for r in rows}
    for m in moves:
        what, before = f"{m['year']} {m['service']}", str(int(m["year"]) - 1)
        new = at[m["year"], m["to_code"], m["service"]]
        if len(new) != 1 or (m["year"], m["to_code"], m["service"]) not in labels:
            problems.append(f"{what}: it isn't one service under {m['to_code']} that year, by the City's name")
            continue
        same = (before, m["from_code"], *new) in held
        if same == ((m["year"], m["service"]) in ANOTHER_CODE):
            problems.append(f"{what}: its code {'is' if same else 'is not'} the one it had under {m['from_code']} in {before}")
        if not same and not at[before, m["from_code"], m["service"]]:
            problems.append(f"{what}: it wasn't under {m['from_code']} in {before}")
    if gone := ANOTHER_CODE - {(m["year"], m["service"]) for m in moves}:
        problems.append(f"the exceptions {sorted(gone)} aren't in the list")
    return problems


def check(data):
    """Check the files read back from the zip. Returns the problems found."""
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        files = {n: z.read(n) for n in z.namelist()}
    problems = []
    if list(files) != [GUIDE_COPY, TABLE, PRICES, NOTES, MOVES]:
        return [f"the zip holds {list(files)}"]
    rows = read_csv(files[TABLE])
    if list(rows[0]) != COLUMNS:
        return [f"the table's columns are {list(rows[0])}"]
    kept = [c for c in COLUMNS if c not in ADDED and c != "produced_on"]
    by_year = defaultdict(list)
    for r in rows:
        by_year[r["year"]].append(r)
    if list(by_year) != [str(y) for y in YEARS] or [r["year"] for r in rows] != sorted(r["year"] for r in rows):
        problems.append(f"1: the years are {list(by_year)}, or aren't in order")
    if len({r["produced_on"] for r in rows}) != 1:
        problems.append("the table has more than one produced_on")

    for y in YEARS:
        mine, source = by_year[str(y)], rows_of(f"output/{y}.normalized-budget.csv")
        if len(mine) != len(source):
            problems.append(f"1: {y} has {len(mine)} rows, and its yearly file {len(source)}")
        wrong = [(i, c) for i, (a, b) in enumerate(zip(mine, source)) for c in kept if a[c] != b[c]]
        if wrong:
            problems.append(f"2: {y}: {len(wrong)} values differ from the yearly file, first {wrong[:3]}")
        total = sum(D(r["amount"]) for r in mine)
        if abs(total) >= 1:
            problems.append(f"3: {y} adds up to {total}")

        published = [r for r in mine if r["row_kind"] == "published"]
        ours = {r["row_kind"] for r in mine} - {"published"}
        if ours - {"journal"}:
            problems.append(f"4: {y} has rows of the kinds {ours}")
        city = {r["source_row"]: r for r in rows_of(f"working/{y}.operating-budget.csv")}
        numbers = {r["source_row"] for r in published}
        missing = [r for n, r in city.items() if n not in numbers]
        rounded = 0
        labels = ["source_file", "source_sheet", "program", "service", "activity", "expense_revenue", "category",
                  "sub_category", "commitment_item"]
        for r in published:
            c = city.get(r["source_row"])
            if c is None or any(r[x] != c[x] for x in labels) or abs(D(r["amount"]) - D(c["amount"])) >= CENT / 2:
                problems.append(f"4: {y} row {r['source_row']} isn't as the City has it")
            elif D(r["amount"]) != D(c["amount"]):
                rounded += 1
        not_filler = [r for r in missing if D(r["amount"]) != 0 or any(r[x] not in ("", "0") for x in labels[2:])]
        if len(numbers) != len(published) or not_filler or missing and y != 2021:
            problems.append(f"4: {y}: {len(missing)} of the City's rows are missing, {len(not_filler)} of them not filler")
        print(f"{y}: {len(mine):6,} rows, {len(published):6,} the City's and {len(mine) - len(published)} ours, adding up to "
              f"{total:.2f}; the City's alone {sum(D(r['amount']) for r in published):,.2f}"
              + (f"; {len(missing):,} filler rows left out, holding ${sum(D(r['amount']) for r in missing)}" if missing else "")
              + (f"; {rounded} amounts rounded to the cent" if rounded else ""))

        want, totals = {}, {}
        for s in rows_of(f"output/{y}.statement.csv"):
            if s["group"] or s["section"] == "Internal transfers" and not s["item"].startswith("Net "):
                line = s["group"] or s["item"]
                if line in want:
                    problems.append(f"6: {y}: the statement has two lines named {line}")
                want[line] = (D(s["amount"]), int(s["rows"]))
            else:
                totals[s["item"]] = (D(s["amount"]), int(s["rows"]))
        got = defaultdict(lambda: [D(0), 0])
        for r in mine:
            got[r["statement_line"]][0] += D(r["amount"])
            got[r["statement_line"]][1] += 1
        got = {k: (v.quantize(CENT, ROUND_HALF_UP), n) for k, (v, n) in got.items()}
        for line in sorted(set(want) | set(got)):
            a, b = got.get(line, (D(0), 0)), want.get(line)
            if a != b and not (b == (D(0), 0) and line not in got):
                problems.append(f"6: {y}: {line!r} adds up to {a}, and the statement has {b}")
        for item, group in (("Operating surplus", [r for r in mine if r["adj_type"] != "transfer"]), ("Balance", mine),
                            ("Net internal transfers", [r for r in mine if r["adj_type"] == "transfer"])):
            a = (sum(D(r["amount"]) for r in group).quantize(CENT, ROUND_HALF_UP), len(group))
            if a != totals.get(item):
                problems.append(f"6: {y}: {item} adds up to {a}, and the statement has {totals.get(item)}")

    tables, info = dashboard.level_codes()
    code_of, _ = dashboard.program_codes()
    for lv in LEVELS:
        names = defaultdict(set)
        for r in rows:
            names[r[f"{lv}_code"]].add(r[f"{lv}_name"])
        bad = [c for c, n in names.items() if not c or len(n) != 1 or n != {info[lv].get(c, {}).get("name")} or "" in n]
        if bad:
            problems.append(f"5: {lv} codes with no name, or not one right name: {bad[:5]}")
        print(f"{lv}: {len(names)} codes, {len(set().union(*names.values()))} names")
    # The services with activity codes, read from the file itself
    coded = {a["service_code"] for a in rows_of("mappings/codes.activities.csv")}
    for r in rows:
        y = int(r["year"])
        ok = (r["program_code"] == code_of.get((y, r["program"]))
              and r["service_code"] == tables[y]["service"].get((r["program_code"], r["service"]))
              and all(r[f"{lv}_code"] == tables[y][lv].get((r["expense_revenue"], r[lv])) for lv in ("category", "sub_category"))
              and r["activity_code"] == (tables[y]["activity"].get((r["service_code"], r["activity"])) if r["service_code"] in coded else ""))
        if not ok:
            problems.append(f"5: {y} row {r['source_row'] or r['entry_id']}: a code isn't the one for its label")
            break
    activities = {r["activity_code"] for r in rows} - {""}
    if not all(c in info["activity"] for c in activities):
        problems.append("5: an activity code isn't in codes.activities.csv")
    print(f"activity: {len(activities)} codes, on {sum(r['activity_code'] != '' for r in rows):,} rows of {len(coded)} services")

    keys = Counter((r["year"], r["source_row"], r["entry_id"], r["entry_line"]) for r in rows)
    if len(keys) != len(rows):
        problems.append(f"7: rows that can't be told apart: {[k for k, n in keys.items() if n > 1][:5]}")

    prices, notes, moves = (read_csv(files[x]) for x in (PRICES, NOTES, MOVES))
    if files[GUIDE_COPY].decode("utf-8") != guide_text():
        problems.append("8: the guide in the zip isn't the one in docs/ with its links made absolute")
    # Every link, in any form: a target in angle brackets can hold spaces
    for target in re.findall(r"\]\(\s*(<[^>]*>|[^)]*)", files[GUIDE_COPY].decode("utf-8")):
        if not re.match(r"https?://|#|mailto:", target.strip("<> ")):
            problems.append(f"8: the guide in the zip has a link that works only in the repository: {target}")
    problems += [f"8: the guide: {p}" for p in check_guide(GUIDE.read_text(encoding="utf-8"), rows, prices, notes, moves, len(files[TABLE]))]
    for name, got, make in ((PRICES, prices, price_rows), (NOTES, notes, note_rows), (MOVES, moves, move_rows)):
        columns, want = make()
        if [{c: r[c] for c in columns[:-1]} for r in got] != want:
            problems.append(f"9: {name} isn't what its sources give")
    problems += [f"10: {p}" for p in check_moves(rows, moves)]
    print(f"{len(rows):,} rows in all; {len(prices)} years of prices and population; {len(notes)} notes on years; "
          f"{len(moves)} services that moved")
    return problems


def main():
    if sys.argv[1:] not in ([], ["--check"]):
        raise SystemExit("Usage: export_all_years.py [--check]")
    data = ZIP.read_bytes() if sys.argv[1:] else build()
    problems = check(data)
    if problems:
        raise SystemExit("\nFAILED" + ("" if sys.argv[1:] else ", and the zip was left as it was") + ":\n- " + "\n- ".join(problems))
    where = ZIP.relative_to(ROOT)
    if sys.argv[1:]:
        print(f"{where}: every check passes")
    elif ZIP.exists() and ZIP.read_bytes() == data:
        print(f"{where}: every check passes; unchanged")
    else:
        ZIP.write_bytes(data)
        print(f"{where}: every check passes; written, {len(data) / 1e6:.2f} MB")


if __name__ == "__main__":
    main()
