"""Apply one year's approved journal entries and classification rules.

    .venv/bin/python scripts/normalize_year.py 2026

Reads   working/{year}.operating-budget.csv      the City's rows, unchanged
        the City's workbook in data/             to confirm that those rows are unchanged
        mappings/{year}.journal-entries.csv      approved rows to add
        mappings/{year}.classification.csv       approved rules, first match wins
        mappings/{year}.expected-totals.csv      the statement those mappings should produce
Writes  output/{year}.normalized-budget.csv      City rows, then added rows, with adjusted columns
        output/{year}.statement.csv              revenues, expenses, transfers, balance
        output/{year}.reconciliation.csv         each step from the City's totals to the adjusted ones

Decisions about a year belong in mappings/, never in this file. Expenses are
positive and revenues negative, as in the City's files. If a check fails, the
script stops and writes nothing.

The balance can't show that a row is in the wrong place, so the statement must also
match expected-totals.csv in every line. When approved mappings change, work out the
new totals separately and update that file. Don't copy them from a failed run.

Every output row ends with produced_on, the date this version of the figures was
produced. Running the script again without changing the results keeps the date.
"""

import csv
import sys
from collections import defaultdict
from datetime import date
from decimal import Decimal
from pathlib import Path

from export_working import OUTPUT_HEADER, find_workbook, read_rows

ROOT = Path(__file__).resolve().parent.parent
TYPES = ("revenue", "expense", "transfer")
PUBLISHED_TYPE = {"Revenues": "revenue", "Expenses": "expense"}
ADDED_COLUMNS = ["row_kind", "entry_id", "entry_line", "rule_id",
                 "adj_type", "adj_category", "is_offset", "flag"]
ZERO = Decimal(0)
LABELS = ["program", "service", "activity", "expense_revenue", "category", "sub_category",
          "commitment_item"]
TOLERANCE = Decimal(1)  # dollars; the City's own file has a few cents of rounding


def read(path):
    with open(path, encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        return list(reader), reader.fieldnames


def write(path, columns, rows):
    with open(path, "w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=columns, lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)


def production_date(files):
    """The existing date if the results haven't changed, otherwise today's."""
    dates = set()
    for path, (columns, rows) in files.items():
        if not path.exists():
            return date.today().isoformat()
        old, _ = read(path)
        if [[r.get(c) for c in columns] for r in old] != [[str(r[c]) for c in columns] for r in rows]:
            return date.today().isoformat()
        dates |= {r.get("produced_on") for r in old}
    return dates.pop() if len(dates) == 1 and None not in dates else date.today().isoformat()


def differences(published, columns, year):
    """How the working rows differ from the City's workbook. Empty if they don't."""
    if columns != OUTPUT_HEADER:
        return [f"columns are {columns}"]
    rows, _ = read_rows(find_workbook(year), year)
    original = {str(row[3]): [str(value) for value in row] for row in rows}
    seen, found = set(), []
    for row in published:
        number = row["source_row"]
        if number in seen:
            found.append(f"row {number} is repeated")
        elif number not in original:
            found.append(f"row {number} is not in the workbook")
        elif list(row.values()) != original[number]:
            found.append(f"row {number} has changed")
        seen.add(number)
    return found + [f"row {number} is missing" for number in original if number not in seen]


def total(rows):
    return sum((Decimal(r["amount"]) for r in rows), ZERO)


def matches(rule, row):
    """A blank match column means "any". Commitment items may be a list separated by ";"."""
    return (rule["match_expense_revenue"] in ("", row["expense_revenue"])
            and rule["match_program"] in ("", row["program"])
            and rule["match_category"] in ("", row["category"])
            and rule["match_source_row"] in ("", row["source_row"])
            and (rule["match_commitment_item"] == ""
                 or row["commitment_item"] in rule["match_commitment_item"].split(";")))


def split_problems(entries, source):
    """Split entries that don't agree with the City's row they replace, or share one."""
    found, used = [], {}
    for entry_id, lines in entries.items():
        if all(x["kind"] != "split" for x in lines):
            continue
        numbers = {x["source_row"] for x in lines}
        if len(numbers) != 1 or not numbers <= source.keys():
            found.append(f"{entry_id} must name one source row, not {sorted(numbers)}")
            continue
        number = numbers.pop()
        if number in used:
            found.append(f"{entry_id} and {used[number]} both split row {number}")
        used[number] = entry_id
        for line in lines:
            for label in LABELS:
                added = label == "commitment_item" and line[label].startswith("(added)")
                if line[label] != source[number][label] and not added:
                    found.append(f"{entry_id}.{line['line']} {label} differs from row {number}")
    return found


def unknown_labels(journal, published):
    """Journal lines whose category labels the City doesn't use together that year."""
    labels = LABELS[3:]  # Expense/Revenue, category, sub-category, commitment item
    used = {tuple(r[c] for c in labels) for r in published}
    return [f"{x['entry_id']}.{x['line']} labels aren't used together in the City's file"
            for x in journal if tuple(x[c] for c in labels) not in used
            and not any(x[c].startswith("(added)") for c in labels)]


def statement_problems(statement, expected):
    """Lines of the statement that differ from the expected totals, in either direction."""
    def lines(rows):
        return {(r["section"], r["item"]): (Decimal(r["amount"]), int(r["rows"])) for r in rows}
    actual, wanted = lines(statement), lines(expected)
    found = [f"{key[1]}: {actual.get(key, 'missing')}, expected {wanted.get(key, 'no such line')}"
             for key in dict.fromkeys([*actual, *wanted]) if actual.get(key) != wanted.get(key)]
    return found + (["a line is repeated"] if len(expected) != len(wanted) else [])


def main(year):
    published, columns = read(ROOT / "working" / f"{year}.operating-budget.csv")
    journal, _ = read(ROOT / "mappings" / f"{year}.journal-entries.csv")
    rules, _ = read(ROOT / "mappings" / f"{year}.classification.csv")
    totals_file = ROOT / "mappings" / f"{year}.expected-totals.csv"
    if not totals_file.exists():
        sys.exit(f"Stopped: {totals_file.name} is missing from mappings/. Nothing was written.")
    expected, _ = read(totals_file)

    failures = []

    def check(passed, message):
        print(("  ok    " if passed else "  FAIL  ") + message)
        if not passed:
            failures.append(message)

    print(f"Checks for {year}")
    found = differences(published, columns, int(year))
    check(not found, f"all {len(published):,} working rows match the City's workbook")
    if found:
        sys.exit("\n".join(["", *found[:10], f"Stopped: {len(found):,} difference(s) from the workbook. "
                            "Nothing was written."]))
    check(all(x["status"].startswith("approved") for x in journal + rules + expected),
          "every journal line, rule and expected total is approved")
    check(all(x["adj_type"] in TYPES for x in journal + rules), "every adjusted type is known")
    check(all(x["is_offset"] in ("yes", "no") for x in rules), "every is_offset is yes or no")
    check(all(x["year"] == year for x in journal), f"every journal line is for {year}")
    check(all(r["expense_revenue"] in PUBLISHED_TYPE for r in published),
          "every published row is Revenues or Expenses")

    # Classify the City's rows. Amounts and labels are copied, never changed.
    output, unmatched, by_rule = [], 0, defaultdict(list)
    for row in published:
        rule = next((x for x in rules if matches(x, row)), None)
        if rule is None:
            unmatched += 1
            continue
        by_rule[rule["rule_id"]].append(row)
        output.append(row | {"row_kind": "published", "entry_id": "", "entry_line": "",
                             "rule_id": rule["rule_id"], "adj_type": rule["adj_type"],
                             "adj_category": rule["adj_category"],
                             "is_offset": rule["is_offset"], "flag": rule["flag"]})
    check(unmatched == 0, f"{len(output):,} of {len(published):,} published rows classified")
    check(total(output) == total(published), f"published total unchanged: {total(published):,.2f}")
    for rule in rules:
        rows = by_rule[rule["rule_id"]]
        check(len(rows) == int(rule["expected_rows"])
              and total(rows) == Decimal(rule["expected_amount"]),
              f"{rule['rule_id']}: {len(rows):,} rows, {total(rows):,.2f}")

    # Add the journal entries. A split keeps the source of the row it replaces.
    source = {r["source_row"]: r for r in published}
    entries = defaultdict(list)
    for line in journal:
        entries[line["entry_id"]].append(line)
        origin = source.get(line["source_row"], {})
        row = {c: line.get(c, "") for c in columns}
        row |= {"source_file": origin.get("source_file", ""),
                "source_sheet": origin.get("source_sheet", "")}
        output.append(row | {"row_kind": "journal", "entry_id": line["entry_id"],
                             "entry_line": line["line"], "rule_id": "",
                             "adj_type": line["adj_type"], "adj_category": line["adj_category"],
                             "is_offset": "no", "flag": ""})
    found = split_problems(entries, source)
    check(not found, "; ".join(["every split matches the one City row it replaces", *found]))
    found = unknown_labels(journal, published)
    check(not found, "; ".join(["every journal line uses the City's labels, or is marked (added)", *found]))
    for entry_id, lines in entries.items():
        kind = lines[0]["kind"]
        if kind == "split":
            backed_out = source.get(lines[0]["source_row"], {"amount": "0"})
            check(total(lines) == 0 and total(lines[:1]) == -Decimal(backed_out["amount"]),
                  f"{entry_id}: backs out {-total(lines[:1]):,.2f} and adds the same back")
        elif kind == "balancing":
            program = lines[0]["program"]
            left = total(r for r in output if r["program"] == program)
            check(left == 0, f"{entry_id}: adds {total(lines):,.2f}; {program} now sums to {left}")
        else:
            check(False, f"{entry_id}: unknown kind of entry '{kind}'")

    balance = total(output)
    check(abs(balance) <= TOLERANCE, f"final balance {balance:,.2f} is within ${TOLERANCE} of zero")

    # Statement
    of_type = {t: [r for r in output if r["adj_type"] == t] for t in TYPES}
    statement = []

    def add(section, item, rows):
        rows = list(rows)
        statement.append({"section": section, "item": item, "amount": total(rows), "rows": len(rows)})

    add("Operating", "Revenues", of_type["revenue"])
    add("Operating", "Expenses", of_type["expense"])
    add("Operating", "Operating surplus", of_type["revenue"] + of_type["expense"])
    for name in dict.fromkeys(r["adj_category"] for r in of_type["transfer"]):
        add("Internal transfers", name, (r for r in of_type["transfer"] if r["adj_category"] == name))
    add("Internal transfers", "Net internal transfers", of_type["transfer"])
    add("Balance", "Balance", output)
    found = statement_problems(statement, expected)
    check(not found, "; ".join(["every line of the statement matches the expected totals", *found]))
    if failures:
        sys.exit(f"\nStopped: {len(failures)} check(s) failed. Nothing was written.")

    # Reconciliation: how each rule and entry moves the City's totals to the adjusted ones
    steps = []

    def step(name, count, change, reason, source_text):
        steps.append({"step": name, "rows": count, **{t: change[t] for t in TYPES},
                      "total": sum(change.values(), ZERO), "reason": reason, "source": source_text})

    change = dict.fromkeys(TYPES, ZERO)
    for r in published:
        change[PUBLISHED_TYPE[r["expense_revenue"]]] += Decimal(r["amount"])
    step("As published", len(published), change, "The City's own totals", published[0]["source_file"])
    for rule in rules:
        change = dict.fromkeys(TYPES, ZERO)
        for r in by_rule[rule["rule_id"]]:
            change[PUBLISHED_TYPE[r["expense_revenue"]]] -= Decimal(r["amount"])
            change[rule["adj_type"]] += Decimal(r["amount"])
        if any(change.values()):
            step(rule["rule_id"], len(by_rule[rule["rule_id"]]), change, rule["reason"], rule["source"])
    for line in journal:
        change = dict.fromkeys(TYPES, ZERO)
        change[line["adj_type"]] += Decimal(line["amount"])
        step(f"{line['entry_id']}.{line['line']}", 1, change, line["reason"], line["source"])
    final = {t: sum((s[t] for s in steps), ZERO) for t in TYPES}
    if any(final[t] != total(of_type[t]) for t in TYPES):
        sys.exit("\nStopped: the reconciliation does not reach the statement. Nothing was written.")
    step("Adjusted", len(output), final, "Sum of the steps above", "")

    out = ROOT / "output"
    out.mkdir(exist_ok=True)
    files = {out / f"{year}.normalized-budget.csv": (columns + ADDED_COLUMNS, output),
             out / f"{year}.statement.csv": (list(statement[0]), statement),
             out / f"{year}.reconciliation.csv": (list(steps[0]), steps)}
    produced_on = production_date(files)
    for path, (names, rows) in files.items():
        write(path, names + ["produced_on"], [r | {"produced_on": produced_on} for r in rows])

    print(f"\n{year} statement, produced on {produced_on} ($ millions, City's signs)")
    for s in statement:
        print(f"  {s['item']:<30}{s['amount'] / 1_000_000:>12,.1f}{s['rows']:>9,} rows")


if __name__ == "__main__":
    if len(sys.argv) != 2 or not sys.argv[1].isdigit():
        sys.exit("Usage: normalize_year.py YEAR")
    main(sys.argv[1])
