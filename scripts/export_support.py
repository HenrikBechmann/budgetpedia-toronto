"""Write the figures of the dashboard's page "How the budget adds up to the property tax".

Reads output/{year}.normalized-budget.csv for 2019 to 2026, and these mapping files:
- support-parts.csv: which rows are the property tax, which of the 12 parts of
  the corporate accounts each of their other rows is in, and which of a
  program's three figures each of its rows is in. Its columns:
    part_id, order, part, side   the part, its place in the list, its name on the page, and whether it's money in or out.
                                 A row with no order isn't one of the 12 parts
    counts_as                    costs, revenue, set aside, drawn or property tax
    applies_to                   corporate accounts, other programs or any program
    adj_type, adj_category, group, flag
                                 the labels in output/ that it matches. "|" separates several, empty matches any,
                                 and "none" is a row without a flag
    programs_only, programs_except   program codes to match, or to leave out
    rows_a_year                  how many rows it must match in every year, where that is known
- support-successors.csv: for a program that isn't in the later of two years,
  the program whose group it goes in, and the note that the page then shows.
- support-notes.csv: the page's notes on years that can't be compared. A break
  is between two years in a row, and a period shows when either year is in it,
  as in trend-notes.csv. A note of the kind alone shows only when its year is
  shown by itself, not beside another. earlier_up_to and later_from limit a note to pairs of
  years whose earlier year is at most one, and whose later year is at least the
  other.
- program-organization.csv (each year's groups, and the corporate accounts),
  program-filters.csv (the rate-supported programs) and codes.programs.csv.

Writes support.json into web/dashboard/public/data/. For each program and year
it has three figures, to the cent: what its costs come to beyond its own
revenue (negative when its revenue is higher), what it sets aside for reserves
and capital, and what it draws from reserves. What the program needs is the
first plus the second, less the third. Also the 12 parts, the property tax and
the special levies. Nothing is rounded, and prices and population are applied on
the page. scripts/export_dashboard.py runs this too.

Checks. It stops and writes nothing if, in any year:
- a row matches no rule in support-parts.csv, or more than one, so that a new
  label stops the build
- a rule, or a label that a rule names, matches no row in any year; or a rule
  matches another number of rows than rows_a_year says
- the groups, the corporate accounts, the rate-supported programs and the
  property tax don't add up to zero, within $1; or the rate-supported programs
  leave more than $1 for the others, which the page would have to show in its sum
- the 12 parts don't add up to the corporate accounts' three figures, found
  without the parts, from the type of each row
- a part, or what the corporate accounts provide, is negative: the page has no
  words for that
- a program has no group in the year, or, compared with a later year, no group
  in that year, its own or its successor's
- a program changes between needing taxes, paying its own way and the corporate
  accounts.
It also stops if a note has no text, or has limits that aren't years on either
side of its break. A period can't have limits.
It counts the rows of the three mapping files where something is still proposed.

Run it alone, or on a copy of the mappings: --mappings DIR --out DIR.
"""
import json
import sys
from collections import defaultdict
from decimal import Decimal as D
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import export_dashboard as E

FILES = ("support-parts.csv", "support-successors.csv", "support-notes.csv",
         "program-organization.csv", "program-filters.csv", "codes.programs.csv")
YEARS = E.YEARS
CORPORATE, RATE, NEEDS = "corporate", "rate", "needs"
RATE_SUPPORTED = ("funding", "rate-supported")   # filter and value, in program-filters.csv
# What a rule can count as, and the types of row that it can then match
COUNTS_AS = {"costs": {"expense", "revenue"}, "revenue": {"revenue"}, "set aside": {"transfer"}, "drawn": {"transfer"},
             "property tax": {"revenue"}}
SIDES = {"costs": "out", "set aside": "out", "revenue": "in", "drawn": "in"}
APPLIES_TO = {"corporate accounts": {CORPORATE}, "other programs": {RATE, NEEDS}, "any program": {CORPORATE, RATE, NEEDS}}
LABELS = ("adj_type", "adj_category", "group", "flag")
LEVIES = "special-levies"   # the part_id whose amount is the special levies, as the page's note gives it
STATUSES = ("approved", "proposed")


def stop(message):
    raise SystemExit(f"export_support.py: {message}. Nothing was written.")


def parts_rules(codes):
    """The rules of support-parts.csv, checked for words that this script doesn't know."""
    rules, labels = [], {}
    for i, r in enumerate(E.mread("support-parts.csv"), start=2):
        where = f"support-parts.csv line {i} ({r['part_id']})"
        if r["counts_as"] not in COUNTS_AS or r["applies_to"] not in APPLIES_TO:
            stop(f"{where}: counts_as is {r['counts_as']!r} and applies_to is {r['applies_to']!r}")
        if (r["counts_as"] == "property tax") != (r["applies_to"] == "any program") or (r["counts_as"] == "revenue" and not r["order"]):
            stop(f"{where}: {r['counts_as']!r} can't apply to {r['applies_to']!r}")
        if r["adj_type"] not in COUNTS_AS[r["counts_as"]]:
            stop(f"{where}: rows of type {r['adj_type']!r} can't count as {r['counts_as']!r}")
        if not r["status"].startswith(STATUSES):
            stop(f"{where}: status is {r['status']!r}")
        for c in ("programs_only", "programs_except"):
            if unknown := [x for x in r[c].split("|") if x and x not in codes]:
                stop(f"{where}: {c} names {unknown}, not in codes.programs.csv")
        if (r["order"] != "") != (r["applies_to"] == "corporate accounts"):
            stop(f"{where}: the parts of the corporate accounts have an order, and nothing else does")
        if r["order"]:
            if r["side"] != SIDES[r["counts_as"]]:
                stop(f"{where}: {r['counts_as']!r} is money {SIDES[r['counts_as']]}, not {r['side']!r}")
            same = (int(r["order"]), r["part"], r["side"])
            if labels.setdefault(r["part_id"], same) != same:
                stop(f"{where}: the part's other rows give it another order, name or side")
        rules.append({"line": where, "id": r["part_id"], "counts_as": r["counts_as"], "sections": APPLIES_TO[r["applies_to"]],
                      "labels": {c: {"" if x == "none" else x for x in r[c].split("|")} if r[c] else None for c in LABELS},
                      "only": {x for x in r["programs_only"].split("|") if x}, "except": {x for x in r["programs_except"].split("|") if x},
                      "rows_a_year": int(r["rows_a_year"]) if r["rows_a_year"] else None})
    if len({v[0] for v in labels.values()}) != len(labels):
        stop("support-parts.csv: two parts have the same order")
    if LEVIES not in labels:
        stop(f"support-parts.csv has no part {LEVIES!r}")
    return rules, sorted(({"id": k, "label": v[1], "side": v[2]} for k, v in labels.items()), key=lambda p: labels[p["id"]][0])


def sections_and_groups():
    """Each program code's section and group in each year: from program-organization.csv and program-filters.csv."""
    rate = {(r["program_code"], y) for r in E.mread("program-filters.csv")
            if (r["filter"], r["value"]) == RATE_SUPPORTED and E.approved(r) for y in E.span(r["years"])}
    section, group = {}, {}
    for i, r in enumerate(E.mread("program-organization.csv"), start=2):
        if not E.approved(r):
            stop(f"program-organization.csv line {i}: status is {r['status']!r}")
        for y in E.span(r["years"]):
            k = (r["program_code"], y)
            if k in section:
                stop(f"program-organization.csv line {i}: {k[0]} is placed twice in {y}")
            if r["group"] == E.CORPORATE_GROUP:
                section[k] = CORPORATE
                if k in rate:
                    stop(f"{k[0]} is both a corporate account and rate-supported in {y}")
                continue
            # The area, as each year's summary table names it, or "Agencies" for every agency
            name = {"City operations": r["area"], "Agencies": "Agencies"}.get(r["group"])
            if name:
                section[k] = RATE if k in rate else NEEDS
                group[k] = name
    return section, group


def successors(codes):
    out = {}
    for i, r in enumerate(E.mread("support-successors.csv"), start=2):
        a, b = r["program_code"], r["successor_code"]
        if a not in codes or b not in codes or a == b or a in out:
            stop(f"support-successors.csv line {i}: {a!r} to {b!r}")
        if not r["status"].startswith(STATUSES):
            stop(f"support-successors.csv line {i}: status is {r['status']!r}")
        if empty := [c for c in ("note", "reason", "source") if not r[c].strip()]:
            stop(f"support-successors.csv line {i}: {' and '.join(empty)} missing")
        out[a] = {"to": b, "note": r["note"]}
    return out


def dated_notes():
    out, seen = [], set()
    for i, r in enumerate(E.mread("support-notes.csv"), start=2):
        where = f"support-notes.csv line {i} ({r['note_id']})"
        years = E.span(r["years"])
        if not r["note_id"] or r["note_id"] in seen:
            stop(f"{where}: the note_id is missing or used twice")
        seen.add(r["note_id"])
        if r["kind"] not in ("break", "period", "alone") or years[0] not in YEARS or years[-1] not in YEARS:
            stop(f"{where}: kind is {r['kind']!r} and years are {r['years']!r}")
        if r["kind"] == "break" and len(years) != 2:
            stop(f"{where}: a break names the two years on either side of it, not {r['years']!r}")
        if r["kind"] == "alone" and len(years) != 1:
            stop(f"{where}: a note of the kind alone names one year, not {r['years']!r}")
        if not r["text"].strip() or not r["source"].strip() or not r["status"].startswith(STATUSES):
            stop(f"{where}: the text, the source or the status is missing")
        limits = {k: r[k] for k in ("earlier_up_to", "later_from") if r[k]}
        if limits and r["kind"] != "break":
            stop(f"{where}: only a break can have {' or '.join(limits)}")
        # Outside these years a limit would hide the note for good, or show it for two years on the same side of the break
        may_be = {"earlier_up_to": (YEARS[0], years[0]), "later_from": (years[-1], YEARS[-1])}
        for k, v in limits.items():
            if not (v.isascii() and v.isdigit()) or not may_be[k][0] <= int(v) <= may_be[k][1]:
                stop(f"{where}: {k} is {v!r}, not a year from {may_be[k][0]} to {may_be[k][1]}")
            limits[k] = int(v)
        out.append({"id": r["note_id"], "kind": r["kind"], "years": [years[0], years[-1]], **limits, "text": r["text"], "source": r["source"]})
    return out


def build(mappings=None):
    """The contents of support.json, checked, and lines saying what was found."""
    if mappings:
        E.MAPPINGS = Path(mappings)
    code_of, _ = E.program_codes()
    display = {(r["code"], y): r["display_name"] for r in E.mread("codes.programs.csv") for y in E.span(r["years"])}
    codes = {c for c, _ in display}
    rules, parts = parts_rules(codes)
    section, group = sections_and_groups()
    follow, notes = successors(codes), dated_notes()

    figures = defaultdict(lambda: [D(0)] * 3)    # (code, year) -> costs beyond its own revenue, set aside, drawn
    amounts = defaultdict(D)                     # (part, year)
    by_type = defaultdict(D)                     # the corporate accounts: (year, transfer or not), without the rules
    tax, produced, count = defaultdict(D), {}, defaultdict(int)
    used = {(i, c): set() for i in range(len(rules)) for c in LABELS}
    for y in YEARS:
        name = f"output/{y}.normalized-budget.csv"
        dates, unmatched, twice, matched, total = set(), defaultdict(int), defaultdict(int), defaultdict(int), D(0)
        for r in E.read(name):
            code, v = code_of.get((y, r["program"])), D(r["amount"])
            if code is None or (code, y) not in section:
                stop(f"{name}, row {r['source_row'] or r['entry_id']}: {r['program']!r} has no code, or no group in program-organization.csv")
            s = section[code, y]
            hits = [i for i, R in enumerate(rules) if s in R["sections"] and (not R["only"] or code in R["only"]) and code not in R["except"]
                    and all(R["labels"][c] is None or r[c] in R["labels"][c] for c in LABELS)]
            if len(hits) != 1:
                (twice if hits else unmatched)[code, *(r[c] for c in LABELS)] += 1
                continue
            R = rules[hits[0]]
            matched[hits[0]] += 1
            for c in LABELS:
                used[hits[0], c].add(r[c])
            count[y] += 1
            total += v
            dates.add(r["produced_on"])
            if R["counts_as"] == "property tax":
                tax[y] -= v
                continue
            f = figures[code, y]
            i = {"set aside": 1, "drawn": 2}.get(R["counts_as"], 0)
            figures[code, y] = [x + (-v if i == 2 else v) if j == i else x for j, x in enumerate(f)]
            if s == CORPORATE:
                amounts[R["id"], y] += v
                by_type[y, r["adj_type"] == "transfer"] += v
        if unmatched:
            stop(f"{name}: no rule in support-parts.csv matches " + "; ".join(f"{n} rows of {' / '.join(x or '-' for x in k)}" for k, n in unmatched.items()))
        if twice:
            stop(f"{name}: more than one rule in support-parts.csv matches " + "; ".join(f"{n} rows of {' / '.join(x or '-' for x in k)}" for k, n in twice.items()))
        for i, R in enumerate(rules):
            if R["rows_a_year"] is not None and matched[i] != R["rows_a_year"]:
                stop(f"{R['line']}: matches {matched[i]} rows in {y}, not {R['rows_a_year']}")
        if abs(total) > 1:
            stop(f"{name}: the rows add up to {total}, not zero")
        produced[y] = max(dates)
    for i, R in enumerate(rules):
        for c in LABELS:
            if R["labels"][c] and (lost := R["labels"][c] - used[i, c]):
                stop(f"{R['line']}: no row in any year has the {c} {sorted(x or 'none' for x in lost)}")
        if not used[i, "adj_type"]:
            stop(f"{R['line']}: matches no row in any year")

    side = {p["id"]: p["side"] for p in parts}
    for (p, y), v in amounts.items():
        amounts[p, y] = -v if side[p] == "in" else v
    three = lambda y, s: [sum((f[i] for (c, z), f in figures.items() if z == y and section[c, z] == s), D(0)) for i in range(3)]
    need = lambda f: f[0] + f[1] - f[2]
    counts = {R["id"]: R["counts_as"] for R in rules if R["id"] in side}
    lines = []
    for y in YEARS:
        corp, rate, needs = three(y, CORPORATE), three(y, RATE), three(y, NEEDS)
        if abs(need(corp) + need(rate) + need(needs) - tax[y]) > 1:
            stop(f"{y}: the groups, the corporate accounts, the rate-supported programs and the property tax don't add up to zero")
        if abs(need(rate)) > 1:
            stop(f"{y}: the rate-supported programs leave {-need(rate):,.2f}, not zero, so what the groups need isn't what the corporate accounts and property tax pay")
        by = defaultdict(D)
        for p in side:
            by[counts[p]] += amounts[p, y]
        if [by["costs"] - by["revenue"], by["set aside"], by["drawn"]] != corp or by["costs"] - by["revenue"] != by_type[y, False] \
                or by["set aside"] - by["drawn"] != by_type[y, True]:
            stop(f"{y}: the parts don't add up to the corporate accounts' three figures")
        if low := [p for p in side if amounts[p, y] < 0]:
            stop(f"{y}: these parts of the corporate accounts are negative: {', '.join(low)}")
        if corp[0] > 0 or need(corp) > 0:
            stop(f"{y}: the corporate accounts' costs are higher than their revenue, or they provide nothing")
        lines.append(f"  {y}: {count[y]:,} rows, each used once; groups need {need(needs)/10**6:,.1f}M, corporate accounts provide {-need(corp)/10**6:,.1f}M, "
                     f"rate-supported left over {-need(rate):,.2f}, property tax {tax[y]/10**6:,.1f}M, special levies {amounts[LEVIES, y]/10**6:,.1f}M")

    programs = {}
    for c in sorted({c for c, _ in figures}):
        ys = [y for y in YEARS if (c, y) in figures]
        if len({section[c, y] for y in ys}) != 1:
            stop(f"{c} is in more than one of the page's sections: {', '.join(f'{y} {section[c, y]}' for y in ys)}")
        s = section[c, ys[0]]
        p = programs[c] = {"section": s, "names": {y: display[c, y] for y in ys}, "figures": {y: [float(x) for x in figures[c, y]] for y in ys}}
        if s != NEEDS:
            continue
        for y in YEARS:
            if y >= ys[0] and (c, y) not in group and not (c in follow and (follow[c]["to"], y) in group):
                stop(f"{c} ({display[c, ys[-1]]}) has no group in {y}, and support-successors.csv gives it none")
        p["groups"] = {y: group[c, y] for y in YEARS if (c, y) in group}
    if idle := [c for c in follow if c not in programs or all((c, y) in group for y in YEARS if y >= min(programs[c]["names"]))]:
        stop(f"support-successors.csv: {', '.join(idle)} has a group of its own in every later year, or no rows")
    data = {"groupings_as_of": E.groupings_as_of(FILES), "produced_on": produced, "years": list(YEARS), "programs": programs, "successors": follow,
            "parts": [{**p, "amounts": {y: float(amounts[p["id"], y]) for y in YEARS}} for p in parts],
            "property_tax": {y: float(tax[y]) for y in YEARS}, "special_levies": {y: float(amounts[LEVIES, y]) for y in YEARS}, "notes": notes}
    # A row can be approved in part, such as its rule but not its reason: it waits while its status says "proposed"
    waiting = {f: n for f in FILES[:3] if (n := sum(not E.approved(r) or "proposed" in r["status"] for r in E.mread(f)))}
    lines += [f"  {len(programs)} programs, {len(parts)} parts and {len(notes)} dated notes",
              "  waiting for Henrik: " + (", ".join(f"{n} rows of {f}" for f, n in waiting.items()) or "nothing")]
    return data, lines


def write(out, mappings=None):
    data, lines = build(mappings)
    out = Path(out)
    out.mkdir(parents=True, exist_ok=True)
    (out / "support.json").write_text(json.dumps(data, indent=1, ensure_ascii=False))
    as_of = data["groupings_as_of"]
    print("\n".join([f"support.json: how the budget adds up to the property tax; groupings as of {as_of['date']}"
                     + ("" if as_of["complete"] else " (some files not committed: " + ", ".join(f for f, d in as_of["files"].items() if not d[:1].isdigit()) + ")")] + lines))


def option(name, default):
    return Path(sys.argv[sys.argv.index(name) + 1]).resolve() if name in sys.argv else default


if __name__ == "__main__":
    write(option("--out", E.OUT), option("--mappings", None))
