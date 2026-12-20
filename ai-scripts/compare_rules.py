"""Compare one year's classification and grouping rules with another, approved year's.

    .venv/bin/python ai-scripts/compare_rules.py 2025 2024
    .venv/bin/python ai-scripts/compare_rules.py 2023 2024 --pairs mappings/label-pairs.2022-2023.csv
    .venv/bin/python ai-scripts/compare_rules.py 2023 2024 --borrow [--pairs FILE]
    .venv/bin/python ai-scripts/compare_rules.py 2024                    one year against its own expected figures

For each rule, shows the rows and dollars it matches in the first year, beside the rule
with the same number in the second. Then it lists rules that match nothing, rules that
moved by more than 25% and $5 million, labels that a rule names but the year's file
lacks, and commitment items that are in one year and not the other.

    --borrow         try the second year's rules on the first year's rows, before the first
                     year has rules of its own. Rules that name a row number are left out,
                     because row numbers change every year, so their rows fall to later rules.
    --pairs FILE     a table of commitment items that mean the same thing in two years, with
                     columns label and label_other_years. Labels in either column are
                     treated as one when rules and labels are compared. With --borrow, the
                     borrowed rules look for both.
    --mappings DIR   read the first year's rules from another folder, such as a scratch copy
    --labels N       how many unpaired labels to list on each side (default 15; 0 for all)

Uses the approved files in mappings/, or the .proposed ones if a year has no approved
ones, and says which. Matching is done by scripts/normalize_year.py's own functions, so
the two can't disagree. Filler rows, which have no labels, are left out of both. Reads only, and writes nothing. Exits with an error if a year's
rules don't match their expected rows and amounts, or leave a row without a rule.
"""

import argparse
import sys
from collections import defaultdict
from decimal import Decimal
from pathlib import Path

sys.dont_write_bytecode = True  # importing the pipeline must not leave files behind
ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

from normalize_year import in_group, is_filler, matches, read, total  # noqa: E402

BIG_SHARE, BIG_AMOUNT = Decimal("0.25"), Decimal(5_000_000)
TESTS = {"classification": matches, "groups": in_group}
SIDES = ("expense_revenue", "category", "sub_category", "commitment_item")


def load(folder, year, name):
    """The approved file, or the proposed one if there is no approved one."""
    for path in (folder / f"{year}.{name}.csv", folder / f"{year}.{name}.proposed.csv"):
        if path.exists():
            return read(path)[0], path.name
    sys.exit(f"{year}.{name}.csv isn't in {folder}, approved or proposed")


def working(year):
    path = ROOT / "working" / f"{year}.operating-budget.csv"
    if not path.exists():
        sys.exit(f"{path} is missing")
    rows = read(path)[0]
    real = [r for r in rows if not is_filler(r)]
    if len(real) != len(rows):
        fillers = [r for r in rows if is_filler(r)]
        if any(Decimal(r["amount"]) for r in fillers):
            sys.exit(f"{year}: a filler row, with no labels, holds money")
        print(f"{year}: {len(fillers):,} filler rows with no labels left out, {money(total(fillers))}")
    return real


def apply(published, rules, journal, group_rules):
    """Sort a year's rows by rule, first match first, as normalize_year.py does."""
    by_rule, output, unmatched = defaultdict(list), [], []
    for row in published:
        rule = next((x for x in rules if matches(x, row)), None)
        if rule is None:
            unmatched.append(row)
            continue
        by_rule["classification", rule["rule_id"]].append(row)
        output.append(row | {"adj_type": rule["adj_type"], "is_offset": rule["is_offset"]})
    output += [line | {"is_offset": "no"} for line in journal]
    for row in output:
        if row["adj_type"] == "transfer":
            continue
        rule = next((x for x in group_rules if in_group(x, row)), None)
        if rule is None:
            unmatched.append(row)
        else:
            by_rule["groups", rule["rule_id"]].append(row)
    return by_rule, unmatched


def match_columns(rule):
    return [c for c in rule if c.startswith("match_")]


def same_match(a, b, one_name):
    """Whether two rules look for the same thing, leaving row numbers out and using the pairs."""
    def parts(rule):
        return {c: {one_name.get(x, x) if c == "match_commitment_item" else x for x in rule[c].split(";")}
                for c in match_columns(rule) if c != "match_source_row"}
    return parts(a) == parts(b) and bool(a["match_source_row"]) == bool(b["match_source_row"])


def money(value):
    return f"{value:,.2f}"


def moved(now, then):
    change = abs(now - then)
    return change > BIG_AMOUNT and change > BIG_SHARE * abs(then)


def check_expected(year, rules, by_rule):
    """Rules whose rows or dollars differ from the ones written in their own file."""
    found = []
    for name in TESTS:
        for rule in rules[name]:
            rows = by_rule[name, rule["rule_id"]]
            wanted = (rule.get("expected_rows") or "none", rule.get("expected_amount") or "none")
            if "none" in wanted or (len(rows), total(rows)) != (int(wanted[0]), Decimal(wanted[1])):
                found.append(f"{year} {name} {rule['rule_id']}: {len(rows):,} rows, {money(total(rows))}, "
                             f"but its file expects {wanted[0]} rows, {wanted[1]}")
    return found


def missing_labels(rules, published, journal):
    """Labels that a rule names and the year's file doesn't have, even if the rule's other labels match."""
    found = []
    present = {c: {r[c] for r in published + journal}
               for c in ("program", *SIDES, "source_row")}
    for name in TESTS:
        for rule in rules[name]:
            for column in match_columns(rule):
                field = column.removeprefix("match_")
                # matches() compares a program or category whole. Only the other lists are split.
                whole = name == "classification" and field != "commitment_item"
                wanted = [rule[column]] if whole else rule[column].split(";")
                gone = [x for x in wanted if x and field in present and x not in present[field]]
                if gone:
                    found.append(f"{name} {rule['rule_id']}: {field} {'; '.join(gone)}")
    return found


def borrow(rules, pairs):
    """Another year's rules, without the ones that name a row, looking for paired labels too."""
    other = defaultdict(set)
    for a, b in pairs:
        other[a].add(b)
        other[b].add(a)
    borrowed, left_out = {}, []
    for name in TESTS:
        borrowed[name] = []
        for rule in rules[name]:
            if rule["match_source_row"]:
                left_out.append(f"{name} {rule['rule_id']}")
                continue
            labels = [x for x in rule["match_commitment_item"].split(";") if x]
            extra = sorted({y for x in labels for y in other[x]} - set(labels))
            borrowed[name].append(rule | {"match_commitment_item": ";".join(labels + extra)})
    return borrowed, left_out


def show_list(title, lines, note=""):
    print(f"\n{title}: {len(lines) or 'none'}" + (f" ({note})" if note and lines else ""))
    for line in lines:
        print(f"  {line}")


def show_labels(year, other, rows, other_rows, one_name, limit):
    """Commitment items in one year's file and not in the other's, largest first."""
    there = {one_name.get(r["commitment_item"], r["commitment_item"]) for r in other_rows}
    groups = defaultdict(list)
    for r in rows:
        if one_name.get(r["commitment_item"], r["commitment_item"]) not in there:
            groups[r["commitment_item"]].append(r)

    def gross(rows):
        return sum((abs(Decimal(r["amount"])) for r in rows), Decimal(0))
    largest = sorted(groups, key=lambda x: (-gross(groups[x]), x))
    everything = [r for x in largest for r in groups[x]]
    labels = len({r["commitment_item"] for r in rows})
    print(f"\nCommitment items in {year} and not in {other}: {len(largest)} of {labels}, "
          f"{len(everything):,} rows, {money(gross(everything))} with signs ignored "
          f"({gross(everything) / gross(rows):.1%} of the file)")
    for label in largest[:limit or None]:
        found = groups[label]
        print(f"  {label!r:<45}{len(found):>6,} rows {money(total(found)):>20}  {found[0]['sub_category']}")
    if limit and len(largest) > limit:
        rest = [r for x in largest[limit:] for r in groups[x]]
        print(f"  and {len(largest) - limit} more, {money(gross(rest))} with signs ignored")


def main():
    parser = argparse.ArgumentParser(description="Compare one year's rules with an approved year's.")
    parser.add_argument("year")
    parser.add_argument("other", nargs="?")
    parser.add_argument("--borrow", action="store_true")
    parser.add_argument("--pairs", type=Path)
    parser.add_argument("--mappings", type=Path, default=ROOT / "mappings")
    parser.add_argument("--labels", type=int, default=15)
    args = parser.parse_args()
    if args.borrow and not args.other:
        parser.error("--borrow needs a second year")

    pairs = [(r["label"], r["label_other_years"]) for r in read(args.pairs)[0]] if args.pairs else []
    # Give every paired label one name. Labels can be paired more than once, so follow the chain.
    one_name = {}
    for a, b in pairs:
        a, b = one_name.get(a, a), one_name.get(b, b)
        one_name |= {x: b for x in [a, *(k for k, v in one_name.items() if v == a)]} | {b: b}

    years, problems = {}, []
    for year in filter(None, (args.other, args.year)):
        folder = args.mappings if year == args.year else ROOT / "mappings"
        published = working(year)
        if args.borrow and year == args.year:
            rules, left_out = borrow(years[args.other]["rules"], pairs)
            journal, names = [], [f"{args.other}'s rules, borrowed, with no journal entries"]
        else:
            loaded = {name: load(folder, year, name) for name in ("classification", "groups", "journal-entries")}
            rules = {name: loaded[name][0] for name in TESTS}
            journal, names = loaded["journal-entries"][0], [x[1] for x in loaded.values()]
        by_rule, unmatched = apply(published, rules["classification"], journal, rules["groups"])
        years[year] = {"rules": rules, "by_rule": by_rule, "published": published, "journal": journal}
        print(f"{year}: {len(published):,} rows; {', '.join(names)}")
        if not (args.borrow and year == args.year):
            found = check_expected(year, rules, by_rule)
            problems += found
            print(f"  {sum(map(len, rules.values()))} rules, {len(found) or 'none'} that differ from "
                  "the expected rows and amounts in their own files")
        if unmatched:
            problems.append(f"{year}: {len(unmatched):,} rows have no rule, {money(total(unmatched))}")

    now = years[args.year]
    then = years.get(args.other)
    nothing, large, changed = [], [], []
    for name in TESTS:
        here = {r["rule_id"]: r for r in now["rules"][name]}
        there = {r["rule_id"]: r for r in then["rules"][name]} if then else {}
        print(f"\n{name.capitalize():<16}{args.year + ' rows':>12}{args.year + ' amount':>22}"
              + (f"{args.other + ' rows':>12}{args.other + ' amount':>22}{'change':>10}" if then else ""))
        for rule_id in [*here, *(x for x in there if x not in here)]:
            rule = here.get(rule_id) or there[rule_id]
            rows = now["by_rule"][name, rule_id]
            label = f"{rule_id} {rule.get('adj_category') or rule.get('group')}"
            line = f"{label[:15]:<16}" + (f"{len(rows):>12,}{money(total(rows)):>22}" if rule_id in here
                                          else f"{'no rule':>12}{'':>22}")
            if then and rule_id in there:
                old = then["by_rule"][name, rule_id]
                share = f"{(total(rows) - total(old)) / abs(total(old)):+.1%}" if total(old) else "n/a"
                line += f"{len(old):>12,}{money(total(old)):>22}{share if rule_id in here else '':>10}"
                if rule_id in here:
                    if moved(total(rows), total(old)):
                        large.append(f"{name} {label}: {money(total(old))} in {args.other}, "
                                     f"{money(total(rows))} in {args.year}")
                    if not args.borrow and not same_match(here[rule_id], there[rule_id], one_name):
                        changed.append(f"{name} {label}")
            elif then:
                line += f"{'no rule':>12}"
                changed.append(f"{name} {label} (new)")
            if then and rule_id not in here:
                if not args.borrow:
                    changed.append(f"{name} {label} (dropped)")
            elif not rows:
                nothing.append(f"{name} {label}")
            print(line)

    show_list(f"Rules that match nothing in {args.year}", nothing)
    if then:
        show_list("Rules that moved by more than 25% and $5 million", large)
        if args.borrow:
            show_list("Rules left out because they name a row", left_out)
        else:
            show_list("Rules that look for something else, are new or are dropped", changed,
                      "paired labels count as the same")
    if not args.borrow:
        show_list(f"Labels that {args.year}'s rules name and its file lacks",
                  missing_labels(now["rules"], now["published"], now["journal"]))
    if then:
        show_labels(args.year, args.other, now["published"], then["published"], one_name, args.labels)
        show_labels(args.other, args.year, then["published"], now["published"], one_name, args.labels)
    show_list("Problems", problems)
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
