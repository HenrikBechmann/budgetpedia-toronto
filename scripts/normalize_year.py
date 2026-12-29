"""Apply one year's approved journal entries and classification rules.

    .venv/bin/python scripts/normalize_year.py 2026

Reads   working/{year}.operating-budget.csv      the City's rows, unchanged
        the City's workbook in data/             to confirm that those rows are unchanged
        mappings/{year}.journal-entries.csv      approved rows to add
        mappings/{year}.classification.csv       approved rules, first match wins
        mappings/{year}.groups.csv               approved rules for the second level, first match wins
        mappings/{year}.added-labels.csv         approved labels: "(added)" ones, and all on balancing lines
        mappings/{year}.expected-totals.csv      the statement those mappings should produce
        mappings/{year}.expected-classification.csv  rows and amounts by type, category and offset
Writes  output/{year}.normalized-budget.csv      City rows, then added rows, with adjusted columns
        output/{year}.statement.csv              revenues, expenses, their groups, transfers, balance
        output/{year}.reconciliation.csv         each step from the City's totals to the adjusted ones
        output/{year}.by-category.csv            how each of the City's categories was treated

Decisions about a year belong in mappings/, never in this file. Expenses are
positive and revenues negative, as in the City's files. If a check fails, the
script stops and writes nothing.

The balance can't show that a row is in the wrong place, so the results must also match
both expected files in every line. Swapped labels can't show there either, so labels with
no City row to compare them with must match their approved list. When approved mappings
change, work out the new totals separately and update those files. Don't copy them from a
failed run.

Filler rows, with 0 or nothing in all seven label columns, are compared with the workbook
like the others. Then they are counted and left out, and the script stops if they hold any
money. 2021 has 3,689 of them.

In the statement, a line with a group is part of the line above it, and "Net reserves"
is a subtotal. Don't add either one in again.

Amounts in output/ are rounded to the cent, after every check has run on the City's own
figures, and each total is the sum of the rounded rows. working/ keeps the City's values.
The expected files in mappings/ hold the unrounded totals, because the checks use them.

Every output row ends with produced_on, the date this version of the figures was
produced. Running the script again without changing the results keeps the date.
"""

import csv
import re
import sys
from collections import defaultdict
from datetime import date
from decimal import ROUND_HALF_UP, Decimal
from pathlib import Path

from export_working import OUTPUT_HEADER, find_workbook, read_rows

ROOT = Path(__file__).resolve().parent.parent
TYPES = ("revenue", "expense", "transfer")
PUBLISHED_TYPE = {"Revenues": "revenue", "Expenses": "expense"}
ADDED_COLUMNS = ["row_kind", "entry_id", "entry_line", "rule_id", "group_rule_id",
                 "adj_type", "adj_category", "group", "is_offset", "flag"]
STATEMENT_BASE = "City of Toronto budgets"  # on every statement line; not the audited statements
RESERVES = ("Contributions to reserves", "Contributions from reserves")
ZERO = Decimal(0)
CENT = Decimal("0.01")
LABELS = ["program", "service", "activity", "expense_revenue", "category", "sub_category",
          "commitment_item"]
# The labels of a balancing line that nothing in the City's file can confirm
LISTED = ("service", "activity", "category", "sub_category", "commitment_item")
KINDS = ("split", "balancing")
# The only forms a status may take. A rule number and the brief that worked out the figures may follow.
STATUS = re.compile(r"approved (?:by|mappings,|grouping rules,|as a subtotal of the two lines above,) "
                    r"Henrik ([0-9]{4}-[0-9]{2}-[0-9]{2})(?: and ([0-9]{4}-[0-9]{2}-[0-9]{2}))?"
                    r"(?: \([A-Z][0-9]+\))?(?:; figures from cbrief-[0-9]{3})?")
# The conditions that matches() and in_group() use. A file with any other match_ column has a condition that
# would be ignored.
RULE_MATCHES = {f"match_{c}" for c in ("expense_revenue", "program", "category", "source_row", "commitment_item")}
GROUP_MATCHES = {f"match_{c}" for c in ("adj_type", "is_offset", "category", "sub_category", "commitment_item",
                                        "source_row")}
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


def approved(status):
    """Whether a status has one of the approved forms, with real dates, in order, not in the future."""
    found = STATUS.fullmatch(status)
    try:
        dates = [date.fromisoformat(d) for d in found.groups() if d] if found else []
    except ValueError:
        return False
    return bool(dates) and dates == sorted(dates) and dates[-1] <= date.today()


def is_filler(row):
    """Whether a row names nothing: every label is 0 or empty. 2021 has thousands of them."""
    return all(row[c] in ("", "0") for c in LABELS)


def differences(published, columns, year):
    """How the working rows differ from the City's workbook, or aren't in its order. Empty if they don't."""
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
    found += [f"row {number} is missing" for number in original if number not in seen]
    # The same rows in another order would pass the tests above
    return found or [f"row {b['source_row']} comes after row {a['source_row']}"
                     for a, b in zip(published, published[1:])
                     if int(b["source_row"]) <= int(a["source_row"])]


def total(rows):
    return sum((Decimal(r["amount"]) for r in rows), ZERO)


def match_column_problems(columns, used, name):
    """Conditions that a mapping file has and the script doesn't use, or the other way around."""
    has = {c for c in columns if c.startswith("match_")}
    return ([f"{name} has a condition that the script doesn't use, {c}" for c in sorted(has - used)]
            + [f"{name} has no column {c}" for c in sorted(used - has)])


def matches(rule, row):
    """A blank match column means "any". Commitment items may be a list separated by ";"."""
    return (rule["match_expense_revenue"] in ("", row["expense_revenue"])
            and rule["match_program"] in ("", row["program"])
            and rule["match_category"] in ("", row["category"])
            and rule["match_source_row"] in ("", row["source_row"])
            and (rule["match_commitment_item"] == ""
                 or row["commitment_item"] in rule["match_commitment_item"].split(";")))


def in_group(rule, row):
    """Like matches(), but every match column may be a list separated by ";"."""
    return all(rule[f"match_{c}"] == "" or row[c] in rule[f"match_{c}"].split(";")
               for c in ("adj_type", "is_offset", "category", "sub_category",
                         "commitment_item", "source_row"))


def kind_problems(entries):
    """Journal lines of an unknown kind, and entries whose lines aren't all of one kind."""
    found = [f"{entry_id}.{x['line']} has an unknown kind, '{x['kind']}'"
             for entry_id, lines in entries.items() for x in lines if x["kind"] not in KINDS]
    return found + [f"{entry_id} mixes kinds" for entry_id, lines in entries.items()
                    if len({x["kind"] for x in lines}) != 1]


def line_number_problems(entries):
    """Entries whose lines aren't numbered 1, 2, 3 and so on, in order, each once."""
    return [f"{entry_id} has lines numbered {', '.join(x['line'] or 'blank' for x in lines)}"
            for entry_id, lines in entries.items()
            if [x["line"] for x in lines] != [str(n + 1) for n in range(len(lines))]]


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


def label_problems(journal, published):
    """Journal lines with labels, a side or a source row that they shouldn't have.

    "(added)" marks a label of our own. "(2021)" marks a service name that the City
    last used for that program in 2021, and it must be in that year's working file,
    with the line's activity.
    """
    labels = LABELS[3:]  # Expense/Revenue, category, sub-category, commitment item
    found, files = [], {}
    programs = {r["program"] for r in published}

    def used(year, *columns):
        """The combinations of labels in these columns of a year's file, or this year's if None."""
        if year not in files:
            path = ROOT / "working" / f"{year}.operating-budget.csv"
            files[year] = published if year is None else read(path)[0] if path.exists() else []
        if (year, columns) not in files:
            files[year, columns] = {tuple(r[c] for c in columns) for r in files[year]}
        return files[year, columns]

    for line in journal:
        name = f"{line['entry_id']}.{line['line']}"
        ours = [c for c in labels if line[c].startswith("(added)")]
        known = [c for c in labels if c not in ours]
        if tuple(line[c] for c in known) not in used(None, *known):
            found.append(f"{name} labels aren't used together in the City's file")
        earlier = re.fullmatch(r"\((\d{4})\) (.+)", line["service"])
        year, service = (earlier[1], earlier[2]) if earlier else (None, line["service"])
        file = f"the City's {year} file" if earlier else "the City's file"
        if service.startswith("(added)"):
            if line["program"] not in programs:
                found.append(f"{name} program isn't in the City's file")
        elif (line["program"], service) not in used(year, "program", "service"):
            found.append(f"{name} service isn't in {file} for that program"
                         + ("" if earlier else ", and isn't marked"))
        if not line["activity"].startswith("(added)") and (
                line["program"], service, line["activity"]) not in used(year, "program", "service", "activity"):
            found.append(f"{name} activity isn't in {file} for that program and service, and isn't marked")
        if line["kind"] == "balancing" and line["source_row"]:
            found.append(f"{name} adds an amount that the City's file leaves out, "
                         f"so it can't have a source row ({line['source_row']})")
        # A split is compared with its source row. A balancing line has no source row, so its
        # side must agree with its sign: money going out is a positive expense.
        side = "Expenses" if Decimal(line["amount"]) > 0 else "Revenues"
        if line["kind"] == "balancing" and line["expense_revenue"] != side:
            found.append(f"{name} is on the {line['expense_revenue']} side, but its sign says {side}")
    return found


def added_label_problems(journal, expected):
    """Differences between the labels in the journal and the approved list, in either direction.

    The list covers every "(added)" label. A balancing line has no City row to be compared
    with, so the list covers all of its labels, marked or not.
    """
    actual = [(x["entry_id"], x["line"], c, x[c]) for x in journal for c in LABELS
              if x[c].startswith("(added)") or (x["kind"] == "balancing" and c in LISTED)]
    wanted = [(x["entry_id"], x["line"], x["column"], x["label"]) for x in expected]
    found = [f"{entry}.{line} {column} '{label}' is " + (
                 "not on the approved list" if (entry, line, column, label) in actual
                 else "approved but not used")
             for entry, line, column, label in sorted(set(actual) ^ set(wanted))]
    return found + (["a label is repeated"] if len(wanted) != len(set(wanted)) else [])


def classification_problems(output, expected):
    """Differences from the expected rows and amounts by type, category, offset and flag."""
    keys = ["adj_type", "adj_category", "is_offset", "flag"]
    actual = defaultdict(lambda: (0, ZERO))
    for r in output:
        count, amount = actual[tuple(r[k] for k in keys)]
        actual[tuple(r[k] for k in keys)] = (count + 1, amount + Decimal(r["amount"]))
    wanted = {tuple(r[k] for k in keys): (int(r["rows"]), Decimal(r["amount"])) for r in expected}
    found = [f"{' / '.join(k)}: {actual.get(k, 'missing')}, expected {wanted.get(k, 'no such line')}"
             for k in dict.fromkeys([*actual, *wanted]) if actual.get(k) != wanted.get(k)]
    return found + (["a line is repeated"] if len(expected) != len(wanted) else [])


def statement_problems(statement, expected):
    """Lines of the statement that differ from the expected totals, in either direction."""
    def lines(rows):
        return {(r["section"], r["item"], r["group"]): (Decimal(r["amount"]), int(r["rows"])) for r in rows}
    actual, wanted = lines(statement), lines(expected)
    found = [f"{key[2] or key[1]}: {actual.get(key, 'missing')}, expected {wanted.get(key, 'no such line')}"
             for key in dict.fromkeys([*actual, *wanted]) if actual.get(key) != wanted.get(key)]
    return found + (["a line is repeated"] if len(expected) != len(wanted) else [])


def cents(value):
    """An amount rounded to the cent, never a negative zero."""
    return Decimal(value).quantize(CENT, ROUND_HALF_UP) + 0


def row_cents(amount):
    """A row's amount for output/: the City's text, unless it has fractions of a cent."""
    return amount if Decimal(amount) == cents(amount) else str(cents(amount))


def rounding_problems(pairs):
    """Totals that rounding the rows moves by more than a cent. Each pair is the same table
    worked out from the City's amounts and from the rounded ones, with its money columns."""
    found = []
    for before, after, money in pairs:
        if len(before) != len(after):
            found.append(f"a table has {len(before)} lines before rounding and {len(after)} after")
        for a, b in zip(before, after):
            found += [f"{a.get('step') or a.get('item') or a.get('category')} {c} moves from {a[c]} to {b[c]}"
                      for c in money if abs(a[c] - b[c]) > CENT]
    return found


def build_statement(output, expected):
    """Revenues and expenses by group, the surplus, the internal transfers and the balance."""
    of_type = {t: [r for r in output if r["adj_type"] == t] for t in TYPES}
    statement = []

    def add(section, item, rows, group=""):
        rows = list(rows)
        statement.append({"section": section, "item": item, "group": group,
                          "amount": total(rows), "rows": len(rows),
                          "statement_base": STATEMENT_BASE})

    for kind, item in (("revenue", "Revenues"), ("expense", "Expenses")):
        add("Operating", item, of_type[kind])
        for group in dict.fromkeys(r["group"] for r in of_type[kind]):
            add("Operating", item, (r for r in of_type[kind] if r["group"] == group), group)
    add("Operating", "Operating surplus", of_type["revenue"] + of_type["expense"])
    for name in dict.fromkeys(r["adj_category"] for r in of_type["transfer"]):
        add("Internal transfers", name, (r for r in of_type["transfer"] if r["adj_category"] == name))
    add("Internal transfers", "Net reserves",
        (r for r in of_type["transfer"] if r["adj_category"] in RESERVES))
    add("Internal transfers", "Net internal transfers", of_type["transfer"])
    add("Balance", "Balance", output)
    # Lines go in the order of the expected totals
    place = {(r["section"], r["item"], r["group"]): n for n, r in enumerate(expected)}
    statement.sort(key=lambda r: place.get((r["section"], r["item"], r["group"]), len(place)))
    return statement


def build_by_category(output, published):
    """How each of the City's categories was treated, with the rows we added on their own lines."""
    by_category = []
    for row_kind in ("published", "journal"):
        kind_rows = [r for r in output if r["row_kind"] == row_kind]
        for side, category in sorted({(r["expense_revenue"], r["category"]) for r in kind_rows}):
            def here(rows):
                return [r for r in rows if (r["expense_revenue"], r["category"]) == (side, category)]
            city, ours = here(published) if row_kind == "published" else [], here(kind_rows)
            by_category.append({
                "row_kind": row_kind, "expense_revenue": side, "category": category,
                "city_rows": len(city), "city_amount": total(city),
                "added_rows": 0 if city else len(ours),
                **{f"treated_as_{t}": total(r for r in ours if r["adj_type"] == t) for t in TYPES},
                "entries": ";".join(dict.fromkeys(r["entry_id"] for r in ours if r["entry_id"]))})
    return by_category


def build_steps(published, rules, by_rule, journal, output):
    """Reconciliation: how each rule and entry moves the City's totals to the adjusted ones."""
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
    if any(final[t] != total(r for r in output if r["adj_type"] == t) for t in TYPES):
        sys.exit("\nStopped: the reconciliation does not reach the statement. Nothing was written.")
    step("Adjusted", len(output), final, "Sum of the steps above", "")
    return steps


def main(year):
    def required(name, folder="mappings"):
        path = ROOT / folder / f"{year}.{name}.csv"
        if not path.exists():
            sys.exit(f"Stopped: {path.name} is missing from {folder}/. Nothing was written.")
        return read(path)

    published, columns = required("operating-budget", "working")
    journal, _ = required("journal-entries")
    rules, rule_columns = required("classification")
    group_rules, group_columns = required("groups")
    added_labels, _ = required("added-labels")
    expected, _ = required("expected-totals")
    expected_classes, _ = required("expected-classification")

    unknown = (match_column_problems(rule_columns, RULE_MATCHES, f"{year}.classification.csv")
               + match_column_problems(group_columns, GROUP_MATCHES, f"{year}.groups.csv"))
    if unknown:
        sys.exit("\n".join([*unknown, "Stopped. Nothing was written."]))

    failures = []

    def check(passed, message):
        print(("  ok    " if passed else "  FAIL  ") + message)
        if not passed:
            failures.append(message)

    print(f"Checks for {year}")
    found = differences(published, columns, int(year))
    check(not found, f"all {len(published):,} working rows match the City's workbook, in its order")
    if found:
        sys.exit("\n".join(["", *found[:10], f"Stopped: {len(found):,} difference(s) from the workbook. "
                            "Nothing was written."]))
    fillers = [r for r in published if is_filler(r)]
    if fillers:
        # Each one must be zero, not only their sum, or two amounts that cancel would disappear
        check(all(Decimal(r["amount"]) == 0 for r in fillers),
              f"{len(fillers):,} filler rows with no labels skipped; they add up to {total(fillers):,.2f}")
        if failures:
            sys.exit("\nStopped: the filler rows hold money. Nothing was written.")
        published = [r for r in published if not is_filler(r)]
    check(all(approved(x["status"])
              for x in journal + rules + group_rules + added_labels + expected + expected_classes),
          "every journal line, rule, listed label and expected total is approved by Henrik, "
          "with dates that are in order and not in the future")
    check(all(x[c].strip() for x in journal + rules for c in ("adj_category", "reason", "source")),
          "every journal line and rule has a category, a reason and a source")
    check(all(x[c].strip() for x in group_rules for c in ("group", "reason", "source"))
          and all(x["match_adj_type"] in ("revenue", "expense") for x in group_rules),
          "every grouping rule has a side, a group, a reason and a source")
    check(all(len({x["rule_id"] for x in y}) == len(y) for y in (rules, group_rules)),
          "no rule number is used twice")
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
    found = kind_problems(entries)
    check(not found, "; ".join(["every journal entry is all split or all balancing", *found]))
    found = line_number_problems(entries)
    check(not found, "; ".join(["the lines of every journal entry are numbered 1, 2, 3 and so on", *found]))
    found = split_problems(entries, source)
    check(not found, "; ".join(["every split matches the one City row it replaces", *found]))
    found = label_problems(journal, published)
    check(not found, "; ".join(["every journal line uses the City's labels and side, or is marked", *found]))
    found = added_label_problems(journal, added_labels)
    check(not found, "; ".join(["every added label, and every label on a balancing line, is as approved", *found]))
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

    balance = total(output)
    check(abs(balance) <= TOLERANCE, f"final balance {balance:,.2f} is within ${TOLERANCE} of zero")

    # Sort revenues and expenses, City rows and added rows alike, into the statement's groups
    ungrouped, by_group_rule = [], defaultdict(list)
    for row in output:
        row |= {"group": "", "group_rule_id": ""}
        if row["adj_type"] == "transfer":
            continue
        rule = next((x for x in group_rules if in_group(x, row)), None)
        if rule is None:
            ungrouped.append(row["source_row"] or row["entry_id"])
            continue
        by_group_rule[rule["rule_id"]].append(row)
        row |= {"group": rule["group"], "group_rule_id": rule["rule_id"]}
    check(not ungrouped, "; ".join(["every revenue and expense row has a group",
                                    *(f"no grouping rule for {x}" for x in ungrouped[:10])]))
    for rule in group_rules:
        rows = by_group_rule[rule["rule_id"]]
        check(len(rows) == int(rule["expected_rows"])
              and total(rows) == Decimal(rule["expected_amount"]),
              f"{rule['rule_id']}: {len(rows):,} rows, {total(rows):,.2f}")

    found = classification_problems(output, expected_classes)
    check(not found, "; ".join(["every type, category, offset and flag matches the expected totals", *found]))

    statement = build_statement(output, expected)
    found = statement_problems(statement, expected)
    check(not found, "; ".join(["every line of the statement matches the expected totals", *found]))

    by_category = build_by_category(output, published)
    treated = [sum((r[f"treated_as_{t}"] for t in TYPES), ZERO) for r in by_category]
    check(all(t == r["city_amount"] for t, r in zip(treated, by_category) if r["row_kind"] == "published")
          and sum(r["city_rows"] for r in by_category) == len(published)
          and sum((r["city_amount"] for r in by_category), ZERO) == total(published)
          and sum(treated, ZERO) == balance,
          f"all {len({r['category'] for r in published})} of the City's categories reconcile to the cent")
    if failures:
        sys.exit(f"\nStopped: {len(failures)} check(s) failed. Nothing was written.")

    steps = build_steps(published, rules, by_rule, journal, output)

    # Round to the cent for output/, now that every check has passed on the City's own figures.
    # A few of the City's amounts carry fractions of a cent (2019 row 9107 is 21525851.509999998).
    # Each total is worked out again from the rounded rows, so it is their sum to the cent.
    rounded = {id(r): r | {"amount": row_cents(r["amount"])} for r in published}
    cent_rows = [rounded[id(r)] for r in published]
    cent_by_rule = defaultdict(list, {k: [rounded[id(r)] for r in v] for k, v in by_rule.items()})
    cent_journal = [x | {"amount": row_cents(x["amount"])} for x in journal]
    cent_output = [r | {"amount": row_cents(r["amount"])} for r in output]
    moved = [abs(Decimal(a["amount"]) - Decimal(b["amount"])) for a, b in zip(output, cent_output)
             if a["amount"] != b["amount"]]
    print(f"  rounding to the cent changed {len(moved)} amount(s)"
          + (f", by at most {max(moved)}" if moved else ""))
    cent_statement = build_statement(cent_output, expected)
    cent_by_category = build_by_category(cent_output, cent_rows)
    cent_steps = build_steps(cent_rows, rules, cent_by_rule, cent_journal, cent_output)
    found = rounding_problems([(statement, cent_statement, ["amount"]),
                               (by_category, cent_by_category,
                                ["city_amount", *(f"treated_as_{t}" for t in TYPES)]),
                               (steps, cent_steps, [*TYPES, "total"])])
    check(not found, "; ".join(["rounding moves no total by more than a cent", *found]))
    check(total(cent_output) == cents(balance),
          f"the balance after rounding, {total(cent_output):,.2f}, is the balance before it, to the cent")
    if failures:
        sys.exit(f"\nStopped: {len(failures)} check(s) failed. Nothing was written.")
    for rows, money in ((cent_statement, ["amount"]),
                        (cent_by_category, ["city_amount", *(f"treated_as_{t}" for t in TYPES)]),
                        (cent_steps, [*TYPES, "total"])):
        for r in rows:
            r |= {c: cents(r[c]) for c in money}

    out = ROOT / "output"
    out.mkdir(exist_ok=True)
    files = {out / f"{year}.normalized-budget.csv": (columns + ADDED_COLUMNS, cent_output),
             out / f"{year}.statement.csv": (list(cent_statement[0]), cent_statement),
             out / f"{year}.reconciliation.csv": (list(cent_steps[0]), cent_steps),
             out / f"{year}.by-category.csv": (list(cent_by_category[0]), cent_by_category)}
    produced_on = production_date(files)
    for path, (names, rows) in files.items():
        write(path, names + ["produced_on"], [r | {"produced_on": produced_on} for r in rows])

    print(f"\n{year} statement, produced on {produced_on} ($ millions, City's signs)")
    for s in cent_statement:
        name = "    " + s["group"] if s["group"] else s["item"]
        print(f"  {name:<30}{s['amount'] / 1_000_000:>12,.1f}{s['rows']:>9,} rows")


if __name__ == "__main__":
    if len(sys.argv) != 2 or not sys.argv[1].isdigit():
        sys.exit("Usage: normalize_year.py YEAR")
    main(sys.argv[1])
