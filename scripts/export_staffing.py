"""Staffing measures by program code and year, 2019 to 2026: operating positions, pay and support,
and pay and support per operating position (pbrief-011, approved by Henrik 2026-12-22; cbrief-042).

Usage: export_staffing.py

Reads
  data/summaries/{year}.staff-positions.csv   the City's counts: "total", "book only" and "budget note" rows
  mappings/staff-positions.program-codes.csv  staff table rows to program codes
  mappings/staff-positions.estimates.csv      estimated counts, and the program-years with no measure
  mappings/codes.programs.csv                 published program names to codes
  mappings/program-organization.csv           which codes are corporate accounts
  output/{year}.normalized-budget.csv         the statement's direct service costs
Writes output/staffing.csv, one row per program code with a budget, and year

Pay: salaries and benefits in direct service costs ("Salaries And Benefits" in 2019 and 2020, then "Salaries" and
"Benefits"), less the recoveries from capital that pay for staff. In 2026 the City books those inside Salaries
(Contra-Cap-S&B). Before 2026 they are a category of their own in direct service costs ("Transfers From Capital",
"xTransfers From Capital" in 2025), taken off pay at the share the program books against salaries in 2026:
Contra-Cap-S&B / (Contra-Cap-S&B + Contra-Cap-Othr), or 100% where the program has no 2026 recoveries.
Support: the rest of direct service costs, apart from the capital recoveries. Outsourcing, grants, debt interest,
offsets and internal charges are left out, being other groups of the statement.

A count is the City's (a staff table row with an operating count, or an estimates file row "measured together", which
gives two programs one average), an estimate (the estimates file gives the count
used), or none (the estimates file gives no count, with its reason, or the program has no staff row). Measures are
given only for counts above zero with pay above zero. Nothing is written unless every check passes.
"""

import csv
import sys
from collections import defaultdict
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MAPPINGS, OUTPUT, SUMMARIES = ROOT / "mappings", ROOT / "output", ROOT / "data" / "summaries"
YEARS = range(2019, 2027)
PAY = {"Salaries And Benefits", "Salaries", "Benefits"}
RECOVERIES = {"Transfers From Capital", "xTransfers From Capital"}
DIRECT = "Direct service costs"
COUNTED = ("total", "book only")

FIELDS = ["year", "code", "program", "operating_positions", "count_source", "count_method", "count_note",
          "pay", "capital_recoveries_off_pay", "support", "pay_per_position", "support_per_position",
          "measure", "in_group_totals", "measure_note", "sources", "produced_on"]

# Non-Program Expenditures (P30): its positions are parking tag operations, counted and shown, but with no measure,
# because its pay also holds central accounts that the detailed budget can't separate from the tag staff's pay
# (Henrik, 2026-12-22). Groups leave it out of their positions and dollars, as the trial did (pbrief-011).
TAGS = "P30"
TAGS_METHOD = "parking tag operations"
TAGS_NOTE = ("Parking tag operations. Non-Program Expenditures' pay also holds central accounts, such as benefits to be "
             "distributed, sick pay and separation pay, which the detailed budget doesn't separate from the parking tag "
             "staff's pay. So no figure per position is given.")

# Pay per position is the same for the TTC's two programs, by construction: the count is split by pay.
TTC = {"P56", "P57"}
TTC_NOTE = ("The TTC's operating count is split between its two programs by their shares of pay, so average pay per position "
            "is given for both together: it is the TTC's as a whole.")


# Two programs measured together: their counts and the detailed budget's dollars are on different structures, because
# services moved between them, and only the two together fit (pbrief-020, approved by Henrik 2026-12-25). The counts are
# the City's own. Average pay and support are the pair's. The estimates file says which two programs, and in which year.
TOGETHER = "measured together"
TOGETHER_NOTE = {2022: (
    "Council's 2022 staff counts, 50 operating positions for the Housing Secretariat and 1,090 for Shelter, Support and "
    "Housing Administration, are from before services moved between them. The detailed budget's pay is from after most of "
    "the move. So average pay and support per position are given for the two programs together. A year later the City "
    "restated the 2022 counts as 230 and 946.1, including positions paid from the capital budget.")}


def read(path):
    with path.open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def span(years):
    out = []
    for part in years.split(";"):
        a, _, b = part.strip().partition("-")
        out += range(int(a), int(b or a) + 1)
    return out


def num(text):
    return float(text) if text not in ("", None) else None


def codes():
    """{(year, published name): code} and the corporate accounts."""
    code_of = {}
    for r in read(MAPPINGS / "codes.programs.csv"):
        for y in span(r["years"]):
            code_of[y, r["published_name"]] = r["code"]
    corporate = {r["program_code"] for r in read(MAPPINGS / "program-organization.csv") if r["group"] == "Corporate accounts"}
    return code_of, corporate


def dollars(year, code_of, problems):
    """By code: pay categories, capital recoveries in direct service costs, the rest of them, and the published names.
    In 2026 also each code's Contra-Cap-S&B and Contra-Cap-Othr."""
    out = defaultdict(lambda: dict(pay=0.0, recoveries=0.0, rest=0.0, cap_pay=0.0, cap_other=0.0, names=set(), rows=0))
    for r in read(OUTPUT / f"{year}.normalized-budget.csv"):
        code = code_of.get((year, r["program"]))
        if code is None:
            problems.append(f"{year}: no code for {r['program']!r}")
            continue
        d = out[code]
        d["names"].add(r["program"])
        d["rows"] += 1
        a = float(r["amount"])
        item = r["commitment_item"].strip()
        if item == "Contra-Cap-S&B":
            d["cap_pay"] += a
        elif item == "Contra-Cap-Othr":
            d["cap_other"] += a
        if r["group"] != DIRECT:
            continue
        if r["category"] in PAY:
            d["pay"] += a
        elif r["category"] in RECOVERIES:
            d["recoveries"] += a
        else:
            d["rest"] += a
    return out


def counts(year, problems):
    """By code: (operating count, source, method, note, sources) from the staff table and the estimates file."""
    staff = {int(r["row"]): r for r in read(SUMMARIES / f"{year}.staff-positions.csv")}
    matched = {(int(r["year"]), int(r["staff_row"])): r["code"] for r in read(MAPPINGS / "staff-positions.program-codes.csv")}
    estimates = {r["code"]: r for r in read(MAPPINGS / "staff-positions.estimates.csv") if int(r["year"]) == year}
    by_code = {}
    for n, r in staff.items():
        if r["kind"] not in COUNTED:
            continue
        code = matched.get((year, n))
        if code is None:
            problems.append(f"{year} row {n} ({r['program']}): no program code")
            continue
        for c in code.split("+"):
            if c in by_code:
                problems.append(f"{year}: two staff rows for {c}")
            by_code[c] = (n, r)
    # The budget notes' rows give the City's split for a program the other rows give only as a total, or only from
    # before changes made in the same decision (cbrief-051)
    notes = {}
    for n, r in staff.items():
        if r["kind"] == "budget note" and r["total_positions"]:
            hits = [c for c, (m, s) in by_code.items() if s["book_program"] == r["book_program"]]
            if len(hits) != 1:
                problems.append(f"{year} row {n}: the budget note's row matches {hits}")
                continue
            notes[hits[0]] = (n, r)
            if hits[0] in estimates:
                problems.append(f"{year} {hits[0]}: both an estimate and a budget note's split")
    out = {}
    for code in set(by_code) | set(estimates):
        n, r = by_code.get(code, (None, None))
        where = [f"data/summaries/{year}.staff-positions.csv row {n}"] if n else []
        e = estimates.get(code)
        if e:
            used = num(e["operating_used"])
            src = f"mappings/staff-positions.estimates.csv ({year}, {code})"
            if used is None and code == TAGS and e["city_operating"]:
                out[code] = (num(e["city_operating"]), "city", TAGS_METHOD, e["basis"], where + [src])
            elif used is None:
                out[code] = (None, "none", e["method"], e["basis"], where + [src])
            elif e["method"] == TOGETHER:
                if used != num(e["city_operating"]) or not r or used != num(r["operating_positions"]):
                    problems.append(f"{year} {code}: {TOGETHER}, but the count used isn't the City's operating count")
                out[code] = (used, "city", TOGETHER, e["basis"], where + [src])
            else:
                out[code] = (used, "estimate", e["method"], e["basis"], where + [src])
        elif code in notes:
            m, s = notes[code]
            out[code] = (num(s["operating_positions"]), "city", "budget note", "",
                         where + [f"data/summaries/{year}.staff-positions.csv row {m}"])
        elif r["operating_positions"]:
            out[code] = (num(r["operating_positions"]), "city", "staff table", "", where)
        else:
            problems.append(f"{year} {code} ({r['program']}): no operating count and no estimate")
    return out


def main():
    problems, rows = [], []
    code_of, corporate = codes()
    for year in YEARS:
        money = dollars(year, code_of, problems)
        count = counts(year, problems)
        share = None
        if year == 2026:
            share = {}
        for code in sorted(set(money) | set(count)):
            if code == "P00":
                continue
            d = money.get(code)
            if d is None:
                if count[code][0]:
                    problems.append(f"{year} {code}: a count but no budget lines")
                continue
            rows.append(dict(year=year, code=code, d=d, count=count.get(code)))
    # Each program's 2026 share of capital recoveries that pays for staff
    share = {}
    for r in rows:
        if r["year"] == 2026:
            d = r["d"]
            whole = d["cap_pay"] + d["cap_other"]
            if whole:
                share[r["code"]] = d["cap_pay"] / whole
    out = []
    for r in rows:
        year, code, d, c = r["year"], r["code"], r["d"], r["count"]
        if year < 2026 and d["cap_pay"]:
            problems.append(f"{year} {code}: Contra-Cap-S&B before 2026")
        if year == 2026 and d["recoveries"]:
            problems.append(f"2026 {code}: Transfers From Capital in 2026")
        off = d["recoveries"] * share.get(code, 1.0)
        pay = d["pay"] + off
        support = d["rest"] + 0.0
        if c is None:
            reason = ("Corporate account: no staff row." if code in corporate
                      else "No staff row." )
            c = (None, "none", "corporate account" if code in corporate else "no staff row", reason, [])
        n, source, method, note, where = c
        ratio = bool(n) and pay > 0 and code != TAGS
        if bool(n) and pay <= 0 and code != TAGS:
            problems.append(f"{year} {code}: a count of {n} but pay of {pay:,.0f}")
        if source != "none" and not n:
            problems.append(f"{year} {code}: count source {source} without a count")
        if source == "none" and pay > 0 and not note:
            problems.append(f"{year} {code}: pay but no count and no reason")
        out.append(dict(
            year=year, code=code, program=" / ".join(sorted(d["names"])),
            operating_positions=show(n), count_source=source, count_method=method, count_note=note,
            pay=f"{pay:.2f}", capital_recoveries_off_pay=f"{-off + 0:.2f}" if year < 2026 else f"{-d['cap_pay'] + 0:.2f}",
            support=f"{support:.2f}",
            pay_per_position=f"{pay / n:.2f}" if ratio else "", support_per_position=f"{support / n:.2f}" if ratio else "",
            measure="yes" if ratio else "no", in_group_totals="yes" if ratio else "no",
            measure_note=TTC_NOTE if ratio and method == "TTC split by pay" else TAGS_NOTE if code == TAGS
            else TOGETHER_NOTE.get(year, "") if ratio and method == TOGETHER else "",
            sources="; ".join(where + [f"output/{year}.normalized-budget.csv ({DIRECT})"])))
    pair_pay(out, problems)
    pair_together(out, problems)
    if problems:
        sys.exit("\n".join(problems[:40]) + f"\n{len(problems)} problems. Nothing was written.")
    write(out)
    report(out)


def pair_pay(out, problems):
    """Where the TTC's count is split by pay, its two programs get the pair's pay per position."""
    for y in YEARS:
        pair = [r for r in out if r["year"] == y and r["code"] in TTC and r["count_method"] == "TTC split by pay"]
        if not pair:
            continue
        if len(pair) != 2:
            problems.append(f"{y}: the TTC's split covers {len(pair)} program(s)")
            continue
        each = sum(float(r["pay"]) for r in pair) / sum(float(r["operating_positions"]) for r in pair)
        for r in pair:
            r["pay_per_position"] = f"{each:.2f}"


def pair_together(out, problems):
    """Two programs measured together both get the pair's average pay and average support."""
    for y in YEARS:
        pair = [r for r in out if r["year"] == y and r["count_method"] == TOGETHER]
        if not pair:
            continue
        if len(pair) != 2 or any(r["measure"] != "yes" for r in pair) or y not in TOGETHER_NOTE:
            problems.append(f"{y}: {TOGETHER} needs two programs with a count and pay, and a note in TOGETHER_NOTE; "
                            f"it has {', '.join(r['code'] for r in pair)}")
            continue
        n = sum(float(r["operating_positions"]) for r in pair)
        for total, each in (("pay", "pay_per_position"), ("support", "support_per_position")):
            average = sum(float(r[total]) for r in pair) / n
            for r in pair:
                r[each] = f"{average:.2f}"


def show(v):
    return "" if v is None else f"{round(v, 2) + 0:g}"


def write(out):
    """Keeps the old produced_on when the contents haven't changed."""
    path = OUTPUT / "staffing.csv"
    today = date.today().isoformat()
    old = read(path) if path.exists() else []
    strip = lambda rs: [{k: v for k, v in r.items() if k != "produced_on"} for r in rs]
    when = old[0]["produced_on"] if old and strip(old) == strip(out) else today
    with path.open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, FIELDS, lineterminator="\n")
        w.writeheader()
        for r in out:
            w.writerow({**r, "produced_on": when})
    print(f"{path.relative_to(ROOT)}: {len(out)} rows, produced_on {when}")


def report(out):
    print("year  positions        pay        support   pay/pos  support/pos  weighting  estimated")
    for y in YEARS:
        rs = [r for r in out if r["year"] == y and r["in_group_totals"] == "yes"]
        n = sum(float(r["operating_positions"]) for r in rs)
        pay = sum(float(r["pay"]) for r in rs)
        sup = sum(float(r["support"]) for r in rs)
        est = sum(float(r["operating_positions"]) for r in rs if r["count_source"] == "estimate")
        print(f"{y}  {n:9,.1f}  {pay / 1e6:9,.1f}M  {sup / 1e6:9,.1f}M  {pay / n:8,.0f}  {sup / n:8,.0f}  {sup / pay:7.1%}  {est:8,.1f}")
        off = sum(float(r["capital_recoveries_off_pay"]) for r in out if r["year"] == y)
        print(f"      capital recoveries taken off pay: {off / 1e6:,.1f}M")


if __name__ == "__main__":
    main()
