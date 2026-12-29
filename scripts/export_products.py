"""Build a formatted spreadsheet (.ods) of one year's pro forma normalized statement.

    .venv/bin/python scripts/export_products.py 2026                     build the next revision
    .venv/bin/python scripts/export_products.py 2026 --published SHA256  list that revision as published

Reads   output/{year}.normalized-budget.csv and output/{year}.statement.csv
        mappings/{year}.groups.csv   the approved grouping rules
        mappings/{year}.classification.csv and {year}.journal-entries.csv   the codes of the change rules and added entries
        scripts/product_notes.py     the words, one block per year
        data/products/revisions.csv  the published revisions, with their checksums
Writes  data/products/{year}.pro-forma-normalized-statement.revision-{number}.ods

Revisions: the number is one more than the year's last published revision, so the file can
be rebuilt until it is published. Every run first checks that each listed file is there and
unchanged. A listed file is never written over.

Publishing: each build prints the file's sha256. A review should name the sha256 of the file
it read. Run --published only for a file that has been reviewed and shared, with the sha256
from the review. It stops if the file isn't exactly that one, so a file that was rebuilt or
edited after its review can't be listed. It also checks the year and revision number shown
inside the file, and compares every figure and row with output/. It doesn't read the words,
so checking those is the review's job.

List a revision as published before you edit product_notes.py for the next one. Once the notes
have a list of changes for the next revision, --published refuses the one before it.

Totals in the file are formulas over its Rows sheet. Before writing, the script
reads the calculated values and the rows back and compares them with output/. If
anything differs, it stops and writes nothing. Needs LibreOffice.

No amount may be typed into the words in product_notes.py, for any year. check_words()
says what counts as an amount.

A year's block can differ from the shared words: leave_out lists shared rule codes that the year
doesn't have, step_words rewords a shared step, extra_transfers adds lines, and internal_charges
explains charges between divisions that don't cancel. If a year has only some of the codes of a
shared step or of a shared line for added rows, its block needs a step and a line ("added") of its
own for them, and words of their own on the Rules sheet, because the shared words were written for
the whole step. The script stops if a shared code isn't in the year's rows and isn't left out, if one
that is left out is there (even when the year's block has words for it), if a code has no step or
line, if a code kept from a partly left-out step has only the shared words, or if charges of $1 or
more are left over without words.

The Rules sheet explains every code in the Rows sheet's Change rule and Group rule columns, and
counts and adds up its rows. The script stops if a code has no line there, or if a line's code
isn't in that year's rows and mappings.

The Changes sheet comes from comparing each revision's file with the one before it. A line or a
rule that a revision renames ("renamed" in the year's block) is compared under its new name, so
only its amounts count. A sheet that
the older revision doesn't have is named there as new, and its figures aren't listed as moved.

The Statement sheet shows the date and time that the spreadsheet was made, in Toronto
time, because there can be several versions in a day. The figures have their own date.
"""

import csv
import hashlib
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile
from collections import defaultdict
from datetime import datetime
from decimal import Decimal
from itertools import product
from pathlib import Path
from zoneinfo import ZoneInfo

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.utils.cell import coordinate_to_tuple
from openpyxl.worksheet.pagebreak import Break

import product_notes as shared

ROOT = Path(__file__).resolve().parent.parent
SOFFICE = shutil.which("soffice") or "/Applications/LibreOffice.app/Contents/MacOS/soffice"
PRODUCTS = ROOT / "data/products"
REVISIONS = PRODUCTS / "revisions.csv"
REVISION_COLUMNS = ["year", "revision", "file", "sha256", "published_on"]
CREDIT = "Budgetpedia (Henrik Bechmann)"
OUR_LICENCE = "Our own work in this file is under the Creative Commons Attribution 4.0 licence (CC BY 4.0). You may use it if you credit Budgetpedia."
LICENCE = "Contains information licensed under the Open Government Licence – Toronto"
LICENCE_LINK = "https://open.toronto.ca/open-data-licence/"
MAPPINGS_LINK = "https://github.com/HenrikBechmann/budgetpedia-toronto/blob/main/mappings/"
TORONTO = ZoneInfo("America/Toronto")

NAVY, GREY, PALE, BAND = "1F3A5F", "595959", "EEF2F7", "D9E2EC"
MILLIONS = '#,##0.0;-#,##0.0;"–"'
DOLLARS = '#,##0.00;-#,##0.00;"–"'
COUNT = '#,##0;-#,##0;"–"'
EXACT = "#,##0.00######;-#,##0.00######;0.00"
PERCENT = '0.0%;-0.0%;"–"'
RENAMED_SHEETS = ("Statement", "Inside each group")  # the sheets whose figures are labelled with a line's or a rule's name
THIN, MEDIUM = Side(style="thin", color="808080"), Side(style="medium", color=NAVY)
DOUBLE = Side(style="double", color=NAVY)

def stop(message):
    sys.exit(f"STOPPED, nothing written: {message}")


def read_revisions():
    """The published revisions. Stops if a listed file is missing or has changed."""
    if not REVISIONS.exists():
        stop(f"{REVISIONS.name} is missing, so published files can't be protected")
    with REVISIONS.open(encoding="utf-8", newline="") as file:
        reader = csv.DictReader(file)
        listed = list(reader)
    if reader.fieldnames != REVISION_COLUMNS:
        stop(f"{REVISIONS.name} should have the columns {REVISION_COLUMNS}")
    if len({x["file"] for x in listed}) != len(listed):
        stop(f"{REVISIONS.name} lists a file twice")
    for year in {x["year"] for x in listed}:
        numbers = [x["revision"] for x in listed if x["year"] == year]
        if numbers != [str(n) for n in range(1, len(numbers) + 1)]:
            stop(f"the {year} revisions in {REVISIONS.name} aren't numbered 1, 2, 3 and so on")
    for x in listed:
        path = PRODUCTS / x["file"]
        if not path.exists():
            stop(f"{x['file']} was published, but it's missing")
        if checksum(path) != x["sha256"]:
            stop(f"{x['file']} was published, and it has changed since")
    return listed


def checksum(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def match(row, want):
    """Whether a row has the values that a filter in product_notes.py asks for."""
    return all(row[FIELDS[k]] in (v if isinstance(v, tuple) else (v,)) for k, v in want.items())


FIELDS = {"row": "source_row", "program": "program", "category": "category", "item": "commitment_item", "type": "adj_type",
          "line": "line", "group_rule": "group_rule", "rule": "change", "city_side": "expense_revenue", "sub_category": "sub_category"}


def add_up(rows, filters):
    """Total of the rows that match one filter or several. Stops if a filter, or one of the values in it, matches nothing."""
    return sum((Decimal(x["amount"]) for want in (filters if isinstance(filters, tuple) else (filters,)) for x in find(rows, want)), Decimal(0))


def find(rows, want):
    """The rows that match one filter. Stops if there are none, or if one of the values in a tuple isn't in any of them."""
    found = [x for x in rows if match(x, want)]
    unused = [v for k, values in want.items() if isinstance(values, tuple) for v in values if not any(x[FIELDS[k]] == v for x in found)]
    if not found or unused:
        stop(f"a note in product_notes.py relies on rows that don't exist: {want}" + (f", for {unused}" if found else ""))
    return found


NUMBER_WORD = (r"\b(?:an?|half|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|(?:thir|four|fif|six|seven|eigh|nine)teen|"
               r"twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|few|several)")
AMOUNT = re.compile("|".join((
    r"\$\s*[-−–]?\s*\d(?:[\d,.]*\d)?",                                                      # $5, $ 5.2
    r"\d(?:[\d,.]*\d)?[\s-]*(?:%|(?:dollars?|cents?)\b)",                                   # 5%, 5 dollars
    r"(?<![\d.,])(?!20(?:19|2\d)[\s-]+rows?\b)\d(?:[\d,.]*\d)?[\s-]*rows?\b",              # 12 rows, but not "2024 rows"
    r"\d(?:[\d,.]*\d)?\s*(?:M|B|K|bn|mn)\b",                                                # 5.2M, 5 B
    r"\b(?:millions?|billions?|thousands?)\b|\bper[\s-]?cent\b|\d\s*per[\s-]?cent",         # five million, millions of, forty per cent
    r"\bdollars\b(?!\s+are\s+nominal\b)",                                                  # fifty dollars, but not "the dollars are nominal"
    NUMBER_WORD + r"[\s-]+cents?\b|\b(?:one|a|single)[\s-]+dollar\b",                           # fifty cents, one dollar
    r"\d{1,3}(?:,\d{3})+|\d+\.\d+",                                                         # 1,234 and 342.2
)), re.IGNORECASE)
COUNCIL_ITEM = re.compile(r"(?<![\w.,$])20\d\d\.[A-Z]{2,3}\d{1,3}\.\d{1,3}(?!\w|%|[.,]\d)")  # 2026.MPB38.1 isn't an amount


# Henrik, 2026-12-20 (cbrief-032, decision 1): Google's own downloads of the uploaded sheets round some
# formula results (2022 revision 1: 71 cells on these two sheets, at most $1.10). Here, not in product_notes.py,
# because it is about Google, not the budget, so check_words() has no figure to check it against
GOOGLE_ROUNDING = "Downloads from Google Sheets can round the amounts on this sheet by up to about $1. The .ods file in the Products folder is exact."


def check_words():
    """Stop if an amount is typed anywhere in product_notes.py. Only the figures can hold one, marked "typed", with its PDF page."""
    def look(value, place):
        if isinstance(value, str):
            found = AMOUNT.search(COUNCIL_ITEM.sub("council item", value))
            if found:
                stop(f"an amount is typed into product_notes.py ({place}), so it can't be checked: {found[0]} in \"{value}\"")
        elif isinstance(value, dict):
            for k, v in value.items():
                look(k, place)
                look(v, f"{place}, {k}")
        elif isinstance(value, (list, tuple, set)):
            for v in value:
                look(v, place)

    def is_figures(key):  # FIGURES, a shared set such as CURRENT_FIGURES, or a year's figures
        return key == "figures" or key == "FIGURES" or key.endswith("_FIGURES")

    blocks = {"shared": {k: v for k, v in vars(shared).items() if not k.startswith("_") and k != "YEARS"}, **shared.YEARS}
    for place, block in blocks.items():
        look({k: v for k, v in block.items() if not is_figures(k)}, place)
        for key in filter(is_figures, block):
            for name, (kind, *how) in block[key].items():
                if kind == "typed" and not re.search(r"PDF pp?\. \d", how[1]):
                    stop(f"the typed figure {name} ({place}) needs its source, with a PDF page")


def add_lines(lines, extra, what, year):
    """The shared lines of one part of the statement, with the lines that only this year has in their places."""
    lines = list(lines)
    for name, after, note in extra:
        if after not in [x[0] for x in lines]:
            stop(f"product_notes.py puts the {year} {what} line \"{name}\" after \"{after}\", which isn't a {what} line")
        if name in [x[0] for x in lines]:
            stop(f"product_notes.py has the {year} {what} line \"{name}\" twice")
        lines.insert(next(n for n, x in enumerate(lines, 1) if x[0] == after), (name, note))
    return lines


def year_notes(rows, rules, year):
    """This year's words from product_notes.py, with every amount worked out from the rows."""
    block = shared.YEARS[year]
    for side, lines in (("revenue", shared.REVENUE + [(x[0], x[2]) for x in block.get("extra_revenue", [])]), ("expense", shared.EXPENSE)):
        unknown = set(block[side]) - {x[0] for x in lines}
        if unknown:
            stop(f"product_notes.py has a {side} note for a line that isn't on the {year} statement: {sorted(unknown)}")
    transfers = add_lines(shared.TRANSFERS, block.get("extra_transfers", []), "transfer", year)
    on_statement = {x["line"] for x in rows if x["adj_type"] == "transfer"}
    if {x[0] for x in transfers} != on_statement:
        stop(f"the transfer lines in product_notes.py don't match the {year} statement. Only in the notes: {sorted({x[0] for x in transfers} - on_statement)}. "
             f"Only on the statement: {sorted(on_statement - {x[0] for x in transfers})}")
    if set(block.get("transfers", {})) - on_statement:
        stop(f"product_notes.py has a note for a transfer that isn't on the {year} statement: {sorted(set(block['transfers']) - on_statement)}")
    transfers = [(line, block.get("transfers", {}).get(line, note)) for line, note in transfers]
    revenue = add_lines(shared.REVENUE, block.get("extra_revenue", []), "revenue", year)
    known = [x[0] for x in revenue]
    on_statement = {x["line"] for x in rows if x["adj_type"] == "revenue"}
    if set(known) != on_statement or len(known) != len(set(known)):
        stop(f"the revenue lines in product_notes.py don't match the {year} statement. Only in the notes: {sorted(set(known) - on_statement)}. "
             f"Only on the statement: {sorted(on_statement - set(known))}. Listed twice: {sorted({x for x in known if known.count(x) > 1})}")
    for label, group, _ in block.get("surplus_without", []):
        if group not in known:
            stop(f"product_notes.py has a {year} line \"{label}\" that leaves out \"{group}\", which isn't a revenue line")
    left_out = block.get("leave_out", set())
    if left_out - set(shared.CHANGE_RULES):
        stop(f"the {year} notes leave out codes that have no shared words: {sorted(left_out - set(shared.CHANGE_RULES))}")
    if left_out & {x["change"] for x in rows}:  # even if the year's block has its own words for them (cbrief-027 Review)
        stop(f"the {year} notes leave out codes that its rows use: {sorted(left_out & {x['change'] for x in rows})}")
    internal = add_up(rows, {"line": "Internal charges"})
    if (abs(internal) >= 1) != ("internal_charges" in block):  # under a dollar is rounding, and is left in total expenses
        stop(f"the {year} internal charges come to {internal:,.2f} dollars, so the year's block " + (
            "has to explain them in \"internal_charges\"" if abs(internal) >= 1 else "can't have \"internal_charges\""))
    def millions(dollars):
        shown = f"{abs(dollars) / 1000000:,.1f}"
        return ("-" if dollars < 0 and shown != "0.0" else "") + f"${shown}M"

    values = {}
    for name, (kind, *how) in {**shared.FIGURES, **block["figures"]}.items():
        if kind == "millions":
            values[name] = millions(add_up(rows, how[0]) * how[1])
        elif kind == "dollars":  # to the cent, for an amount too small to show in millions; whole dollars without cents
            amount = add_up(rows, how[0]) * how[1]
            values[name] = f"${amount:,.0f}" if amount == amount.to_integral_value() else f"${amount:,.2f}"
        elif kind == "less":  # rows less a typed figure in millions, such as "$250M"
            left = add_up(rows, how[0]) * how[1] / 1000000 - Decimal(block["figures"][how[2]][1].strip("$M"))
            if left <= 0:
                stop(f"the figure {name} ({year}) should be more than zero, but it is {left}")
            values[name] = f"${left:,.1f}M"
        elif kind == "without":  # the rows of one filter, less the rows of another
            values[name] = millions((add_up(rows, how[0]) - add_up(rows, how[1])) * how[2])
        elif kind == "percent":
            values[name] = f"{add_up(rows, how[0]) / add_up(rows, how[1]):.0%}"
        elif kind == "rows":
            values[name] = f"{len(find(rows, how[0])):,} rows"
        elif kind == "debt_at":  # how far the surplus moves if this percentage of debt charges is interest, and the decimals to show
            interest, both = (add_up(rows, shared.FIGURES["interest_share"][n]) for n in (1, 2))
            values[name] = f"${abs(both * Decimal(str(how[0])) / 100 - interest) / 1000000:,.{how[1]}f}M"
        else:
            values[name] = how[0]
    by_row = {x["source_row"]: x["commitment_item"] for x in rows if x["row_kind"] == "published"}
    for number, label in block["named_rows"].items():
        if by_row.get(number) != label:
            stop(f"the notes name row {number} as \"{label}\", but it is \"{by_row.get(number)}\"")

    def fill(text):
        for number in re.findall(r"\brows? (\d+)", text):
            if number not in block["named_rows"]:
                stop(f"a note names row {number}, which isn't in named_rows")
        return text.format(**values)

    names = {**shared.RULE_NAMES, **block["rule_names"]}
    if {x[0] for x in rules} != set(names):
        stop(f"the grouping rules don't match the plain names in product_notes.py: {sorted({x[0] for x in rules} ^ set(names))}")
    change_rules = {**{code: words for code, words in shared.CHANGE_RULES.items() if code not in left_out}, **block["change_rules"]}
    read_codes = lambda name, column: {x[column] for x in csv.DictReader((ROOT / f"mappings/{year}.{name}.csv").open(encoding="utf-8-sig", newline=""))}
    group_reasons = {**shared.GROUP_REASONS, **block["group_reasons"]}
    for what, words, *sources in (("change rule", change_rules, {x["change"] for x in rows}, read_codes("classification", "rule_id") | read_codes("journal-entries", "entry_id")),
                                  ("grouping rule", group_reasons, {x["group_rule"] for x in rows} - {""}, set(names))):
        for codes in sources:
            if codes - set(words):
                stop(f"the {year} Rules sheet has no line for these codes ({what}): {sorted(codes - set(words))}")
            if set(words) - codes:
                stop(f"the {year} Rules sheet has a line for these codes ({what}), which aren't in that year's rows or mappings: {sorted(set(words) - codes)}")
    step_words, steps = block.get("step_words", {}), []
    if set(step_words) - {x[0] for x in shared.STEPS}:
        stop(f"the {year} notes reword steps that aren't shared: {sorted(set(step_words) - {x[0] for x in shared.STEPS})}")
    own_steps = {i for _, ids, _ in block["steps"] for i in ids}
    for label, ids, why in shared.STEPS:
        if not left_out & set(ids):
            steps.append((label, ids, fill(step_words.get(label, why))))
        elif label in step_words:
            stop(f"the {year} notes reword a step that they leave out: \"{label}\"")
        elif set(ids) - left_out - own_steps:  # a shared step's words may not be true of only part of it
            stop(f"the {year} notes leave out only part of the step \"{label}\", so the rest needs a step in that year's block: {sorted(set(ids) - left_out - own_steps)}")
        elif (set(ids) - left_out) & set(shared.CHANGE_RULES) - set(block["change_rules"]):
            # the shared words of such a code were written for the whole step, so they may be false here (cbrief-029: J03 in 2019)
            stop(f"the {year} notes have their own step for part of \"{label}\", so these codes need words of their own too: "
                 f"{sorted((set(ids) - left_out) & set(shared.CHANGE_RULES) - set(block['change_rules']))}")
    steps += [(label, ids, fill(why)) for label, ids, why in block["steps"]]
    covered = [i for _, ids, _ in steps for i in ids] + sorted(shared.NOT_STEPS | block["not_steps"])
    if sorted(covered) != sorted({x["change"] for x in rows}):
        stop(f"the bridge doesn't cover these rules once each: {sorted(set(covered) ^ {x['change'] for x in rows}) or covered}")
    items = []
    for label, source, assumed, wrong in block["open_items"]:
        if source and not isinstance(source[0], float):
            add_up(rows, source[0])
        elif source and source[1] and abs(add_up(rows, source[1]) / 1000000 - Decimal(str(source[0]))) > Decimal("0.05"):
            stop(f"\"{label}\" was typed in as {source[0]}, but output/ gives {add_up(rows, source[1]) / 1000000:.3f}")
        items.append((label, source, assumed and fill(assumed), wrong and fill(wrong)))
    added = {x["entry_id"] for x in rows if x["row_kind"] == "journal"}
    added_lines = block.get("added", []) + [(label, ids) for label, ids in shared.ADDED if not left_out & set(ids)]
    if sorted(i for _, ids in added_lines for i in ids) != sorted(added):
        stop(f"the lines for added rows on the sheet By City category don't cover these {year} entries once each: "
             f"{sorted({i for _, ids in added_lines for i in ids} ^ added)}")
    expense = [(group, fill(block["expense"].get(group, note))) for group, note in shared.EXPENSE]
    if "internal_charges" in block:
        expense.append(("Internal charges", fill(block["internal_charges"])))
        divisions = None
    else:
        divisions = fill(shared.DIVISIONS + (f" The {abs(internal) * 100:.0f} cents left over, from rounding in the City's file, are in total expenses." if internal else ""))
    return {
        "revenue": [(group, fill(block["revenue"].get(group, note))) for group, note in revenue],
        "without": [(label, group, fill(note)) for label, group, note in block.get("surplus_without", [])],
        "expense": expense,
        "transfers": [(line, fill(note)) for line, note in transfers],
        "principles": [fill(x) for x in shared.PRINCIPLES],
        "divisions": divisions, "added": added_lines,
        "steps": steps, "steps_footnote": fill(block["steps_footnote"]), "rule_names": names, "open_items": items,
        "change_rules": {code: (fill(meaning), fill(why)) for code, (meaning, why) in sorted(change_rules.items())},
        "group_reasons": {code: fill(why) for code, why in sorted(group_reasons.items())},
        "reviewed": fill(block["reviewed"]), "typed_note": fill(block["typed_note"]),
        "changes": {number: [fill(x) for x in texts] for number, texts in block["changes"].items()},
    }


def group_rows(rows, year):
    """Take each row's group from output/, and check the groups against the approved rules."""
    with (ROOT / f"mappings/{year}.groups.csv").open(encoding="utf-8-sig", newline="") as file:
        rules = [(x["rule_id"], x["match_adj_type"], x["reason"], x["group"], int(x["expected_rows"]), Decimal(x["expected_amount"]))
                 for x in csv.DictReader(file)]
    approved, seen = {x[0]: (x[1], x[3]) for x in rules}, defaultdict(lambda: [0, Decimal(0)])
    for row in rows:
        row["group_rule"] = row["group_rule_id"]
        row["change"] = row["entry_id"] if row["row_kind"] == "journal" else row["rule_id"]
        row["line"] = row["adj_category"] if row["adj_type"] == "transfer" else row["group"]
        if row["adj_type"] == "transfer":
            if row["group"] or row["group_rule"]:
                stop(f"row {row['source_row'] or row['entry_id']} is a transfer, but has a group")
            continue
        if approved.get(row["group_rule"]) != (row["adj_type"], row["group"]):
            stop(f"the group of row {row['source_row'] or row['entry_id']} doesn't follow its rule")
        seen[row["group_rule"]][0] += 1
        seen[row["group_rule"]][1] += Decimal(row["amount"])
    # output/ is rounded to the cent, and the approved amounts aren't. normalize_year.py lets rounding
    # move a total by up to a cent, so allow the same here
    for rule_id, _, _, _, count, amount in rules:
        if seen[rule_id][0] != count or abs(seen[rule_id][1] - amount) > Decimal("0.01"):
            stop(f"grouping rule {rule_id} gives {seen[rule_id]}, but {count} and {amount} were approved")
    return rules


def put(ws, ref, value, fmt=None, bold=False, italic=False, color="000000", size=10, fill=None,
        wrap=False, indent=0, align=None, top=None, bottom=None):
    cell = ws[ref]
    cell.value = value
    cell.font = Font(name="Arial", size=size, bold=bold, italic=italic, color=color)
    cell.alignment = Alignment(horizontal=align or ("left" if indent else None), vertical="top", wrap_text=wrap, indent=indent)
    if fmt:
        cell.number_format = fmt
    if fill:
        cell.fill = PatternFill("solid", fgColor=fill)
    if top or bottom:
        cell.border = Border(top=top, bottom=bottom)
    return cell


def height(ws, row, *texts_and_widths):
    """Row height for wrapped Arial 10: about 1.2 characters per unit of column width."""
    lines = max(-(-len(t) // max(1, int(w * 1.2))) for t, w in texts_and_widths)
    ws.row_dimensions[row].height = max(16, 13 * lines + 4)


def sheet(wb, title, heading, intro, widths, landscape=True):
    ws = wb.create_sheet(title)
    ws.sheet_view.showGridLines = False
    for i, w in enumerate(widths, 1):
        ws.column_dimensions[get_column_letter(i)].width = w
    put(ws, "A1", heading, bold=True, size=15, color=NAVY)
    ws.row_dimensions[1].height = 24
    last = get_column_letter(len(widths))
    for n, text in enumerate(intro, 2):
        ws.merge_cells(f"A{n}:{last}{n}")
        put(ws, f"A{n}", text, color=GREY, wrap=True)
        height(ws, n, (text, sum(widths)))
    ws.page_setup.orientation = "landscape" if landscape else "portrait"
    ws.page_setup.paperSize = ws.PAPERSIZE_LETTER
    ws.page_setup.fitToWidth, ws.page_setup.fitToHeight = 1, 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.page_margins.left = ws.page_margins.right = ws.page_margins.top = 0.5
    ws.page_margins.header = 0
    ws.print_options.horizontalCentered = True
    ws.oddFooter.center.text = f"{CREDIT} – draft – page &P"
    return ws, len(intro) + 3


def header(ws, row, names, numeric, indented=()):
    for i, name in enumerate(names, 1):
        ref = f"{get_column_letter(i)}{row}"
        put(ws, ref, name, bold=True, color="FFFFFF", fill=NAVY, wrap=True, align="right" if i in numeric else "left",
            indent=1 if i - 1 in numeric and i not in numeric or i in indented else 0)
    height(ws, row, *((name, ws.column_dimensions[get_column_letter(i)].width * 0.85) for i, name in enumerate(names, 1)))


def break_pages(ws, starts, last, page):
    """Set the printed pages of a sheet, so that a heading stays with the row under it.

    starts: the first row of each block that has to stay whole. page: the height that fits on a page, in points.
    """
    used = sum(ws.row_dimensions[n].height or 15 for n in range(1, starts[0]))
    for first, end in zip(starts, [*starts[1:], last + 1]):
        tall = sum(ws.row_dimensions[n].height or 15 for n in range(first, end))
        if used + tall > page:
            ws.row_breaks.append(Break(id=first - 1))
            used = 0
        used += tall


def cells(x):
    """One line of the Rows sheet."""
    return [int(x["source_row"]) if x["source_row"] else None, x["program"], x["service"], x["activity"], x["expense_revenue"],
            x["category"], x["sub_category"], x["commitment_item"], float(x["amount"]), x["adj_type"], x["line"], x["group_rule"],
            x["change"], "Added" if x["row_kind"] == "journal" else "City"]


def build(rows, rules, statement, notes, year, revision, history, agreed, made):
    n = len(rows) + 1
    col = {k: f"Rows!${c}$2:${c}${n}" for k, c in zip(
        ("row", "program", "service", "activity", "side", "category", "sub_category", "item", "amount",
         "type", "line", "group_rule", "rule", "kind"), "ABCDEFGHIJKLMN")}

    def total(*pairs):
        return f"SUMIFS({col['amount']}," + ",".join(f'{col[k]},{v}' for k, v in pairs) + ")"

    q = lambda s: '"' + s.replace('"', '""') + '"'
    produced_on = rows[0]["produced_on"]
    wb = Workbook()
    wb.remove(wb.active)
    check = {}

    # Statement
    widths = [44, 14, 12, 78]
    ws, r = sheet(wb, "Statement", f"City of Toronto: {year} operating budget, pro forma normalized statement", [
        "$ millions, nominal (not adjusted for inflation)",
        "The City's approved budget, rearranged into an ordinary income statement (\"normalized\"). It is our version and partly estimated (\"pro forma\"). "
        "The City didn't produce it. It counts money that comes into or goes out of the City as a whole, and shows money moved between the City's own accounts separately.",
        f"Revision {revision}, a draft made on {made:%Y-%m-%d at %H:%M} (Toronto time), from figures of {produced_on}. The Changes sheet says what changed in each revision. "
        f"Made by {CREDIT}, with an AI assistant (Claude). {notes['reviewed']}",
        f"Statement base: City of Toronto budgets. Source: the City's {year} detailed budget (its approved operating budget spreadsheet), "
        f"{sum(x['row_kind'] == 'published' for x in rows):,} rows, plus {sum(x['row_kind'] == 'journal' for x in rows)} added by us. "
        "These are approved budget amounts, not actual results.",
        OUR_LICENCE,
        LICENCE,
    ], widths, landscape=False)
    put(ws, "A2", ws["A2"].value, bold=True)
    put(ws, f"A{r - 2}", LICENCE, color="0563C1").hyperlink = LICENCE_LINK
    header(ws, r, ["", "$ millions", "Share", "What's in it"], {2, 3})
    r += 1

    def section(title):
        nonlocal r
        for c in "ABCD":
            put(ws, f"{c}{r}", title if c == "A" else None, bold=True, color=NAVY, fill=BAND, size=11)
        ws.row_dimensions[r].height = 18
        r += 1

    def line(label, formula, note="", share=None, style="item", key=None):
        nonlocal r
        bold = style in ("total", "result")
        top = THIN if style in ("total", "sub") else MEDIUM if style == "result" else None
        bottom = DOUBLE if style == "result" else None
        fill = PALE if style == "result" else None
        o = dict(bold=bold, italic=style == "sub", top=top, bottom=bottom, fill=fill)
        put(ws, f"A{r}", label, indent=1 if style == "item" else 2 if style == "sub" else 0, **o)
        put(ws, f"B{r}", formula, MILLIONS, **o)
        put(ws, f"C{r}", share, PERCENT, color=GREY, **{**o, "bold": False})
        put(ws, f"D{r}", note, color=GREY, wrap=True, indent=1, **{**o, "bold": False, "italic": False})
        height(ws, r, (note, widths[3]))
        if key:
            check[("Statement", f"B{r}")] = key
        r += 1
        return r - 1

    def block(title, items, type_, sign, total_label):
        section(title)
        first, end = r, r + len(items)
        for label, note in items:
            line(label, f"={sign}{total(('type', q(type_)), ('line', f'$A{r}'))}/1000000", note,
                 # A share too small to show would read "-0.0%"
                 f"=ROUND(B{r}/B${end},3)" if label == "Internal charges" else f"=B{r}/B${end}", key=(type_, label))
        # Charges between City divisions have no line of their own unless the year explains them, but cents can be left in them
        hidden = type_ == "expense" and "Internal charges" not in [x[0] for x in items]
        unseen = "+" + total(("type", q("expense")), ("line", q("Internal charges"))) + "/1000000" if hidden else ""
        return line(total_label, f"=SUM(B{first}:B{end - 1}){unseen}", "", f"=SUM(C{first}:C{end - 1})", "total", (type_, None))

    rev = block("Revenues", notes["revenue"], "revenue", "-", "Total revenues")
    r += 1
    exp = block("Expenses", notes["expense"], "expense", "", "Total expenses")
    r += 1
    surplus = line("Operating surplus", f"=B{rev}-B{exp}", "Revenues from outside the City, less expenses paid outside the City.", None, "result", "surplus")
    for label, group, note in notes["without"]:  # what the surplus would be without one line of revenue
        line(label, f"=B{surplus}-{next(ref for (_, ref), key in check.items() if key == ('revenue', group))}", note, None, "sub", ("without", group))
    r += 1
    section("Net internal transfers: where the surplus goes")
    t = lambda label: f"={total(('type', q('transfer')), ('line', q(label)))}/1000000"
    a, b = (line(x, t(x), note, key=("transfer", x)) for x, note in notes["transfers"][:2])  # to and from reserves
    net = line("Net reserves", f"=B{a}+B{b}", "The two lines above, together. It doesn't show how much the City's reserves grow or shrink: "
               "money for capital reserve funds is under To capital, and some of what is drawn never came in through the operating budget.", None, "sub", "net reserves")
    others = [line(x, t(x), note, key=("transfer", x)) for x, note in notes["transfers"][2:]]
    nt = line("Net internal transfers", f"=B{net}+SUM(B{others[0]}:B{others[-1]})", "", None, "total", ("transfer", None))
    r += 1
    cents = f"{abs(statement['Balance', '']) * 100:.0f}"
    line("Balance", f"=ROUND(B{surplus}-B{nt},3)", "Operating surplus less net internal transfers." + (
        f" The exact figure is {cents} cents, from rounding in the City's file." if cents != "0" else ""), None, "result", "zero")
    r += 1
    for text in (
        *([notes["divisions"]] if notes["divisions"] else []),
        "The groups are judgements meant to be recognizable. The City's categories weren't designed for this, so some fits are loose. "
        "See the sheets Inside each group, and Open items.",
        "This isn't an audited or accounting statement. It leaves out depreciation, for example, so don't compare it with the City's financial statements.",
    ):
        ws.merge_cells(f"A{r}:D{r}")
        put(ws, f"A{r}", text, color=GREY, italic=True, wrap=True)
        height(ws, r, (text, sum(widths)))
        r += 1
    ws.page_setup.fitToHeight = 1

    # Bridge
    widths = [50, 13, 13, 14, 15, 72, 22]
    imbalance = -sum(Decimal(x["amount"]) for x in rows if x["row_kind"] == "published")
    ws, r = sheet(wb, "From City to normalized", "From the City's totals to ours", [
        "Each step moves amounts between columns" + (", or adds an amount that is missing from the City's file" if abs(imbalance) >= 1 else "") + ". $ millions. "
        "To see the rows behind a step, filter the Rows sheet on its change rules. The Rules sheet explains each one. Rules D01 and D02 mark rows left as the City has them.",
        f"The City's file doesn't balance: revenues are ${imbalance / 1000000:,.1f}M higher than expenses. The first step explains why." if abs(imbalance) >= 1 else
        "The City's file balances: its revenues equal its expenses. We added no money to it.",
        *notes["principles"],
    ], widths)
    header(ws, r, ["Step", "Revenues", "Expenses", "Internal transfers", "Left to explain", "Why", "Change rules"], {2, 3, 4, 5})
    ws[f"G{r}"].alignment = Alignment(horizontal="left", vertical="top", indent=2)
    r += 1
    start = r
    city = lambda side, *more: total(("side", q(side)), ("kind", q("City")), *more)

    def bridge(label, values, why, style="item", rules_used=None):
        nonlocal r
        o = dict(bold=style == "total", top=THIN if style == "total" else None, fill=PALE if style == "total" else None)
        put(ws, f"A{r}", label, wrap=True, **o)
        for c, v in zip("BCD", values):
            put(ws, f"{c}{r}", v, MILLIONS, **o)
        put(ws, f"E{r}", f"=ROUND(B{r}-C{r}-D{r},3)" if style == "total" else None, MILLIONS, **o)
        put(ws, f"F{r}", why, color=GREY, wrap=True, indent=1, **{**o, "bold": False})
        put(ws, f"G{r}", rules_used, color=GREY, indent=2, **{**o, "bold": False})
        height(ws, r, (why, widths[5]), (label, widths[0]))
        r += 1

    bridge("The City's detailed budget", [f"=-{city('Revenues')}/1000000", f"={city('Expenses')}/1000000", 0], "As published.", "total")
    for label, ids, why in notes["steps"]:
        rev_f = "-(" + "+".join(f"{total(('rule', q(i)), ('type', q('revenue')))}-{city('Revenues', ('rule', q(i)))}" for i in ids) + ")"
        exp_f = "+".join(f"{total(('rule', q(i)), ('type', q('expense')))}-{city('Expenses', ('rule', q(i)))}" for i in ids)
        tra_f = "+".join(total(("rule", q(i)), ("type", q("transfer"))) for i in ids)
        bridge(label, [f"={rev_f}/1000000", f"=({exp_f})/1000000", f"=({tra_f})/1000000"], why, rules_used=", ".join(ids))
    end = r
    bridge("Normalized", [f"=SUM({c}{start}:{c}{end - 1})" for c in "BCD"], "Matches the Statement sheet.", "total")
    for c, k in zip("BCD", ("revenue", "expense", "transfer")):
        check[("From City to normalized", f"{c}{end}")] = (k, None)
    if notes["steps_footnote"]:
        ws.merge_cells(f"A{r + 1}:G{r + 1}")
        put(ws, f"A{r + 1}", notes["steps_footnote"], color=GREY, italic=True, wrap=True)
        height(ws, r + 1, (notes["steps_footnote"], sum(widths)))
    ws.freeze_panes = f"B{start}"

    # Groups
    widths = [36, 72, 16, 12, 12]
    ws, r = sheet(wb, "Inside each group", "What each group is made of", [
        f"The grouping rules as of {agreed}. They may still be refined. $ millions.",
        "To see the rows behind a line, filter the Rows sheet on its group rule. The Rules sheet explains each one.",
    ], widths)
    header(ws, r, ["Group", "What's in it", "$ millions", "Rows", "Rule"], {3, 4})
    r += 1
    top = r
    for group, type_, sign in ([(g, "revenue", "-") for g, _ in notes["revenue"]] + [(g, "expense", "") for g, _ in notes["expense"]]
                               + [("Internal charges", "expense", "")] * ("Internal charges" not in [g for g, _ in notes["expense"]])):
        mine = [x for x in rules if x[3] == group and x[1] == type_]
        mine.sort(key=lambda x: -abs(x[5]))
        first = r
        for rule in mine:
            put(ws, f"A{r}", group if r == first else None, bold=True, color=NAVY, top=THIN if r == first else None)
            put(ws, f"B{r}", notes["rule_names"][rule[0]], wrap=True, top=THIN if r == first else None)
            # Internal charges usually add up to zero, so round away the tiny remainder that would show as "-0.0"
            millions = f"{sign}{total(('group_rule', f'$E{r}'))}/1000000"
            put(ws, f"C{r}", f"=ROUND({millions},8)" if group == "Internal charges" else f"={millions}", MILLIONS, top=THIN if r == first else None)
            put(ws, f"D{r}", f"=COUNTIF({col['group_rule']},$E{r})", COUNT, color=GREY, top=THIN if r == first else None)
            put(ws, f"E{r}", rule[0], color=GREY, indent=1, top=THIN if r == first else None)
            height(ws, r, (notes["rule_names"][rule[0]], widths[1]))
            check[("Inside each group", f"C{r}")] = ("rule", rule[0], sign)
            r += 1
        if len(mine) > 1:
            put(ws, f"B{r}", "Total", bold=True, fill=PALE, align="right")
            added = f"SUM(C{first}:C{r - 1})"
            put(ws, f"C{r}", f"=ROUND({added},8)" if group == "Internal charges" else f"={added}", MILLIONS, bold=True, fill=PALE)
            put(ws, f"D{r}", f"=SUM(D{first}:D{r - 1})", COUNT, color=GREY, fill=PALE)
            put(ws, f"E{r}", None, fill=PALE)
            check[("Inside each group", f"C{r}")] = (type_, group)
            r += 1
    ws.freeze_panes = f"A{top}"

    # Categories. The City's name for the one that holds these taxes changes between years
    taxes = {x["category"] for x in rows if x["group_rule_id"] in ("R02", "R05", "R10")}
    if len(taxes) != 1:
        stop(f"property tax, the land transfer tax and water sales should be in one City category, not {len(taxes)}")
    widths = [42, 10, 22, 22, 22, 22]
    ws, r = sheet(wb, "By City category", "How the City's categories were treated", [
        "Dollars and cents, with the City's signs: expenses positive, revenues negative. Each City line adds across to its total.",
        f"The City's category {taxes.pop()} is much broader than our All other revenue. It also holds property tax, the land transfer tax and water sales.",
        GOOGLE_ROUNDING,
    ], widths)
    header(ws, r, ["City category", "Rows", "City total", "Counted as revenue", "Counted as expense", "Counted as transfer"], {2, 3, 4, 5, 6})
    r += 1
    top, totals = r, []

    def category(label, conditions, city_total):
        nonlocal r
        count = "COUNTIFS(" + ",".join(f"{col[k]},{v}" for k, v in conditions) + ")"
        put(ws, f"A{r}", label, indent=1)
        put(ws, f"B{r}", f"={count}", COUNT, color=GREY)
        put(ws, f"C{r}", f"={total(*conditions)}" if city_total else None, DOLLARS)
        for c, k in zip("DEF", ("revenue", "expense", "transfer")):
            put(ws, f"{c}{r}", f"={total(*conditions, ('type', q(k)))}", DOLLARS)
        r += 1

    def category_total(label, formulas, style="total"):
        nonlocal r
        for c in "ABCDEF":
            put(ws, f"{c}{r}", label if c == "A" else formulas(c), None if c == "A" else COUNT if c == "B" else DOLLARS,
                bold=True, top=THIN if style == "total" else MEDIUM, bottom=DOUBLE if style == "result" else None, fill=PALE)
        r += 2

    for side in ("Revenues", "Expenses"):
        put(ws, f"A{r}", f"City {side.lower()}", bold=True, color=NAVY, size=11)
        r += 1
        first = r
        sums = defaultdict(Decimal)
        for x in rows:
            if x["expense_revenue"] == side and x["row_kind"] == "published":
                sums[x["category"]] += Decimal(x["amount"])
        for c in sorted(sums, key=lambda k: -abs(sums[k])):
            category(c, [("side", q(side)), ("category", f"$A{r}"), ("kind", q("City"))], True)
        totals.append(r)
        category_total(f"Total City {side.lower()}", lambda c, f=first, l=r - 1: f"=SUM({c}{f}:{c}{l})")
    put(ws, f"A{r}", "Rows we added", bold=True, color=NAVY, size=11)
    r += 1
    first = r
    for label, ids in notes["added"]:
        put(ws, f"A{r}", label, indent=1)
        put(ws, f"B{r}", "=" + "+".join(f"COUNTIF({col['rule']},{q(i)})" for i in ids), COUNT, color=GREY)
        for c, k in zip("DEF", ("revenue", "expense", "transfer")):
            put(ws, f"{c}{r}", "=" + "+".join(total(("rule", q(i)), ("type", q(k))) for i in ids), DOLLARS)
        r += 1
    totals.append(r)
    category_total("Total added", lambda c, f=first, l=r - 1: f"=SUM({c}{f}:{c}{l})")
    for c, k in zip("DEF", ("revenue", "expense", "transfer")):
        check[("By City category", f"{c}{r}")] = ("signed", k)
    check[("By City category", f"C{totals[0]}")] = ("city", "Revenues")
    check[("By City category", f"C{totals[1]}")] = ("city", "Expenses")
    category_total("Normalized", lambda c: None if c == "C" else "=" + "+".join(f"{c}{t}" for t in totals), "result")
    ws.freeze_panes = f"B{top}"

    # Open items
    widths = [42, 13, 70, 70]
    ws, r = sheet(wb, "Open items", "Estimates and open items", [
        "Where the City's file doesn't settle the question, we made the most sensible assumption we could and list it here. $ millions.",
    ], widths)
    header(ws, r, ["Item", "$ millions", "What we assumed", "If that's wrong"], {2}, {4})
    r += 1
    top, starts, under_heading = r, [], False
    for label, source, assumed, wrong in notes["open_items"]:
        if not under_heading:
            starts.append(r)
        under_heading = assumed is None
        if under_heading:
            for c in "ABCD":
                put(ws, f"{c}{r}", label if c == "A" else None, bold=True, color=NAVY, fill=BAND)
            ws.row_dimensions[r].height = 18
            r += 1
            continue
        typed = isinstance(source[0], float)
        if typed:
            formula = source[0]
        else:
            filters, sign = source
            # One SUMIFS for each combination of values
            parts = [total(*((k, v if k == "row" else q(v)) for k, v in zip(want, values)))
                     for want in (filters if isinstance(filters, tuple) else (filters,))
                     for values in product(*(v if isinstance(v, tuple) else (v,) for v in want.values()))]
            formula = f"={'-' if sign < 0 else ''}({'+'.join(parts)})/1000000"
            check[("Open items", f"B{r}")] = ("open", filters, sign)
        put(ws, f"A{r}", label, bold=True, wrap=True, bottom=THIN)
        put(ws, f"B{r}", formula, MILLIONS, bottom=THIN, color="0000FF" if typed else "000000")
        put(ws, f"C{r}", assumed, wrap=True, bottom=THIN, indent=1)
        put(ws, f"D{r}", wrong, wrap=True, bottom=THIN, indent=1)
        height(ws, r, (assumed, 62), (wrong, 62), (label, 36))
        r += 1
    put(ws, f"A{r + 1}", notes["typed_note"], color=GREY, italic=True)
    break_pages(ws, starts, r + 1, 740)  # LibreOffice fits about 767 at this sheet's width. The rest is a margin for other programs
    ws.freeze_panes = f"B{top}"

    # Rules
    widths = [12, 50, 84, 11, 23]
    ws, r = sheet(wb, "Rules", "What each rule code means", [
        "Every line on the Rows sheet has a code in its Change rule column, and most have one in its Group rule column. To look up a row, find its codes here.",
        "A change rule says what we did with a row that the City published, or why we added one. Codes that start with D mark rows left as the City has them. Codes that start with J are entries that we added. "
        "A group rule says which line of the statement a row of revenue (R) or expense (E) belongs to.",
        "Dollars and cents, with the City's signs: expenses positive, revenues negative. Money put into reserves, capital or debt principal is positive, and money taken out of reserves is negative. "
        "So a minus sign on an expense code means that it lowers expenses. A code with rows but no dollars (–) has amounts that cancel.",
        GOOGLE_ROUNDING,
        "The reasons here are short versions. The full ones, with their sources, are in these files in our public repository:",
        *(["Change rules"] * 3),
    ], widths)
    for n, (text, name) in enumerate((("Change rules C and D", "classification"), ("Added entries J", "journal-entries"), ("Group rules E and R", "groups")), r - 4):
        put(ws, f"A{n}", f"{text}: {year}.{name}.csv", color="0563C1").hyperlink = f"{MAPPINGS_LINK}{year}.{name}.csv"
        ws.row_dimensions[n].height = 16
    header(ws, r, ["Code", "What it means", "Why", "Rows", "Dollars"], {4, 5}, {3})  # "Why" lines up with its indented text
    ws.print_title_rows = f"{r}:{r}"
    r += 1
    ws.freeze_panes = f"A{r}"

    def rule_block(title, lines, column, total_label):
        nonlocal r
        for c in "ABCDE":
            put(ws, f"{c}{r}", title if c == "A" else None, bold=True, color=NAVY, fill=BAND, size=11)
        ws.row_dimensions[r].height = 18
        r += 1
        first = r
        for code, meaning, why in lines:
            # Transfers have no group rule, so their line is found by how the rows are counted
            key, value = ("type", q("transfer")) if code == "(blank)" else (column, f"$A{r}")
            put(ws, f"A{r}", code, bold=True, color=NAVY, bottom=THIN)
            put(ws, f"B{r}", meaning, wrap=True, bottom=THIN)
            put(ws, f"C{r}", why, wrap=True, bottom=THIN, indent=1)
            put(ws, f"D{r}", f"=COUNTIF({col[key]},{value})", COUNT, color=GREY, bottom=THIN)
            put(ws, f"E{r}", f"=ROUND({total((key, value))},2)", DOLLARS, bottom=THIN)
            height(ws, r, (meaning, widths[1] * 0.92), (why, widths[2] * 0.92))
            check[("Rules", f"D{r}")], check[("Rules", f"E{r}")] = ("count", column, code), ("dollars", column, code)
            r += 1
        for c in "ABCDE":
            put(ws, f"{c}{r}", total_label if c == "A" else f"=SUM(D{first}:D{r - 1})" if c == "D" else f"=ROUND(SUM(E{first}:E{r - 1}),2)" if c == "E" else None,
                COUNT if c == "D" else DOLLARS if c == "E" else None, bold=True, top=THIN, fill=PALE)
        check[("Rules", f"D{r}")], check[("Rules", f"E{r}")] = ("count", column, None), ("dollars", column, None)
        r += 2

    rule_block("Change rules", [(code, *words) for code, words in notes["change_rules"].items()], "rule", "Total, change rules")
    rule_block("Group rules", [(code, notes["rule_names"][code], why) for code, why in notes["group_reasons"].items()]
               + [("(blank)", "Transfers, which have no group rule", "Money moved inside the City, " + (
                   "debt principal and investments" if "Investments" in [x for x, _ in notes["transfers"]] else "and debt principal,") + " are neither revenue nor expenses. So these rows aren't in a group.")],
               "group_rule", "Total, group rules and transfers")

    # Changes
    if history:
        widths = [30, 62, 24, 20, 20]
        ws, r = sheet(wb, "Changes", "What changed in each revision", [
            "Newest first. The script that made this file compared the figures on every sheet with those in the revision before, and the rows one by one. "
            "Amounts are in the units of their own sheet.",
        ], widths)
        for number, date, figures in reversed(history):
            for c in "ABCDE":
                put(ws, f"{c}{r}", f"Revision {number}, made on {date}" if c == "A" else None, bold=True, color=NAVY, fill=BAND, size=11)
            ws.row_dimensions[r].height = 18
            r += 1
            for text in notes["changes"][number] + ([figures["summary"]] if figures else []):
                ws.merge_cells(f"A{r}:E{r}")
                put(ws, f"A{r}", "• " + text, wrap=True)
                height(ws, r, (text, sum(widths)))
                r += 1
            if figures and figures["moved"]:
                header(ws, r, ["Sheet", "Figure", "Column", f"Revision {number - 1}", f"Revision {number}"], {4, 5})
                r += 1
                for (title, *labels, column), old, new in figures["moved"]:
                    label = " – ".join(str(x) for x in labels if x)
                    for c, v in zip("ABC", (title, label, column)):
                        put(ws, f"{c}{r}", v, wrap=True, bottom=THIN)
                    for c, v in zip("DE", (old, new)):
                        put(ws, f"{c}{r}", "not listed" if v is None else v, EXACT, bottom=THIN, align="right")
                    height(ws, r, (label, widths[1]))
                    r += 1
            r += 1

    # Rows
    ws = wb.create_sheet("Rows")
    names = ["City row", "Program", "Service", "Activity", "City side", "City category", "City sub-category", "Commitment item", "Amount, $",
             "Counted as", "Statement line", "Group rule", "Change rule", "Source"]
    header(ws, 1, names, {1, 9})
    ws.row_dimensions[1].height = 32  # two lines, in case a heading wraps
    # Short headings need about 5 units more than their text, for the filter button in Google Sheets
    for i, w in enumerate([14, 46, 46, 34, 15, 40, 40, 26, 19, 17, 31, 17, 18, 14], 1):
        ws.column_dimensions[get_column_letter(i)].width = w
    font, added = Font(name="Arial", size=9), PatternFill("solid", fgColor="FFF6DD")
    for r, x in enumerate(rows, 2):
        journal = x["row_kind"] == "journal"
        for i, value in enumerate(cells(x), 1):
            c = ws.cell(r, i, value)
            c.font = font
            if i in (2, 10):
                c.alignment = Alignment(horizontal="left", indent=1)
            if journal:
                c.fill = added
        ws.cell(r, 9).number_format = DOLLARS
    ws.freeze_panes = "C2"
    ws.auto_filter.ref = f"A1:N{n}"
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToWidth, ws.page_setup.fitToHeight = 1, 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.print_title_rows = "1:1"

    wb.properties.title = f"City of Toronto {year} operating budget, pro forma normalized statement (draft)"
    wb.properties.creator = CREDIT
    return wb, check


def convert(source, kind, folder):
    result = subprocess.run([SOFFICE, f"-env:UserInstallation=file://{folder}/profile", "--headless", "--convert-to", kind,
                             "--outdir", str(folder), str(source)], capture_output=True, text=True, timeout=300)
    target = folder / f"{source.stem}.{kind}"
    if not target.exists():
        stop(f"LibreOffice didn't make the {kind} file: {result.stderr.strip()}")
    return target


def add_view_settings(path, book):
    """Put back the frozen headings and hidden gridlines, which LibreOffice drops in a background conversion."""
    item = lambda name, kind, value: f'<config:config-item config:name="{name}" config:type="{kind}">{value}</config:config-item>'
    tables = ""
    for ws in book:
        row, column = (n - 1 for n in coordinate_to_tuple(ws.freeze_panes or "A1"))
        tables += (f'<config:config-item-map-entry config:name="{ws.title}">'
                   + item("CursorX", "int", 0) + item("CursorY", "int", row)
                   + item("HorizontalSplitMode", "short", 2 if column else 0) + item("VerticalSplitMode", "short", 2 if row else 0)
                   + item("HorizontalSplitPosition", "int", column) + item("VerticalSplitPosition", "int", row)
                   + item("ActiveSplitRange", "short", 3 if column and row else 2)
                   + item("PositionLeft", "int", 0) + item("PositionRight", "int", column)
                   + item("PositionTop", "int", 0) + item("PositionBottom", "int", row)
                   + item("ShowGrid", "boolean", "true" if ws.title == "Rows" else "false")
                   + "</config:config-item-map-entry>")
    views = ('<config:config-item-map-indexed config:name="Views">'
             "<config:config-item-map-entry>" + item("ViewId", "string", "view1")
             + f'<config:config-item-map-named config:name="Tables">{tables}</config:config-item-map-named>'
             + item("ActiveTable", "string", "Statement")
             + "</config:config-item-map-entry></config:config-item-map-indexed>")
    with zipfile.ZipFile(path) as old:
        parts = [(info, old.read(info)) for info in old.infolist()]
    with zipfile.ZipFile(path, "w") as new:
        for info, data in parts:  # same order and compression: the format needs "mimetype" first and uncompressed
            if info.filename == "settings.xml":
                text = data.decode("utf-8")
                start, found, rest = text.partition('<config:config-item-set config:name="ooo:view-settings">')
                inside, end, after = rest.partition("</config:config-item-set>")
                if not found or not end or 'config:name="Views"' in text:
                    stop("the settings in the .ods aren't laid out as expected")
                data = (start + found + inside + views + end + after).encode("utf-8")
            new.writestr(info, data, compress_type=info.compress_type)


def verify(path, check, rows, statement):
    """Compare the calculated cells with output/, at full precision."""
    book = load_workbook(path, data_only=True)
    errors = [f"{ws.title}!{c.coordinate} {c.value}" for ws in book if ws.title != "Rows" for line in ws.iter_rows() for c in line
              if isinstance(c.value, str) and c.value.startswith(("#", "Err:"))]
    if errors:
        stop(f"formula errors: {errors[:5]}")
    amount = lambda f: sum((Decimal(x["amount"]) for x in rows if f(x)), Decimal(0))
    items = {"revenue": "Revenues", "expense": "Expenses"}
    named = {"revenue": statement["Revenues", ""], "expense": statement["Expenses", ""], "transfer": statement["Net internal transfers", ""]}
    for (title, ref), key in check.items():
        sign, scale = 1, Decimal(1000000)
        if key[0] in ("count", "dollars"):  # the Rules sheet: rows and dollars of one code, or of a whole block
            _, column, code = key
            mine = [x for x in rows if code is None or x[FIELDS[column]] == ("" if code == "(blank)" else code)]
            want = Decimal(len(mine)) if key[0] == "count" else sum((Decimal(x["amount"]) for x in mine), Decimal(0))
            got = book[title][ref].value
            if got is None or abs(Decimal(str(got)) - want) > Decimal("0.005"):
                stop(f"{title}!{ref} shows {got}, but output/ gives {want}")
            continue
        if key == "zero":
            want = Decimal(0)
        elif key == "surplus":
            want = -statement["Operating surplus", ""]
        elif key[0] == "without":
            want = -statement["Operating surplus", ""] + statement["Revenues", key[1]]
        elif key == "net reserves":
            want = statement["Net reserves", ""]
        elif key[0] == "signed":
            want, scale = named[key[1]], 1
        elif key[0] == "city":
            want, scale = amount(lambda x: x["row_kind"] == "published" and x["expense_revenue"] == key[1]), 1
        elif key[0] == "open":
            want = add_up(rows, key[1]) * key[2]
        elif key[0] == "rule":
            want = amount(lambda x: x["group_rule"] == key[1]) * (-1 if key[2] else 1)
        else:
            want = named[key[0]] if key[1] is None else statement[(items[key[0]], key[1]) if key[0] in items else (key[1], "")]
            sign = -1 if key[0] == "revenue" else 1
        got = book[title][ref].value
        if got is None or abs(Decimal(str(got)) * scale - want * sign) > Decimal("0.01"):
            stop(f"{title}!{ref} shows {got}, but output/ gives {want * sign / scale}")
    found = [line for line in book["Rows"].iter_rows(min_row=2, max_col=14, values_only=True) if any(v is not None for v in line)]
    names = [c.value for c in book["Rows"][1]]  # looked up once, because each lookup reads the whole sheet
    for n, (line, x) in enumerate(zip(found, rows), 2):
        for name, got, want in zip(names, line, cells(x)):
            same = isinstance(got, (int, float)) and abs(got - want) <= 0.005 if isinstance(want, float) else (got or "") == (want or "")
            if not same:
                stop(f"Rows, line {n}, {name}: the file has {got}, but output/ gives {want}")
    if len(found) != len(rows):
        stop(f"the Rows sheet has {len(found):,} rows, but output/ has {len(rows):,}")
    return len(check)


def figures_in(path):
    """Every number in a finished spreadsheet, by sheet, section, label and column. Rows are kept apart."""
    book, figures, rows = load_workbook(path, data_only=True), {}, {}
    for ws in book:
        if ws.title == "Changes":
            continue
        lines = list(ws.iter_rows(values_only=True))
        if ws.title == "Rows":
            for line in lines[1:]:
                if line[0] is None and line[1] is None:
                    continue
                # An added row is known by its entry, label and treatment, and its place among rows with the same three
                key = (line[13], line[0], line[12], line[7], line[9]) if line[13] == "Added" else (line[13], line[0], None, line[7], None)
                while line[13] == "Added" and key in rows:
                    key = (*key[:5], key[5] + 1 if len(key) > 5 else 2)
                if key in rows or (line[13] == "City" and line[0] is None):
                    stop(f"two rows look the same in {path.name}: {key}")
                rows[key] = dict(zip(lines[0], line))
            continue
        top = next((n for n, line in enumerate(lines) if sum(isinstance(v, str) and v != "" for v in line) >= 3), None)
        if top is None:
            stop(f"no headings on the sheet {ws.title} in {path.name}")
        section = first = ""
        for line in lines[top + 1:]:
            numbers = {lines[top][n]: v for n, v in enumerate(line) if isinstance(v, (int, float)) and not isinstance(v, bool)}
            first = line[0] or first
            if not numbers:
                section = line[0] or section
                continue
            # On the Rules sheet the code is the label. Its meaning can be reworded without the figures moving
            second = line[1] if isinstance(line[1], str) and ws.title != "Rules" else ""
            for column, value in numbers.items():
                key = (ws.title, section if line[0] or not second else "", first, second, column)
                if key in figures:
                    stop(f"two figures have the same labels in {path.name}: {key}")
                figures[key] = value
    return figures, rows


def rename(figures, names, newer):
    """The older revision's figures, with the lines and rules that the newer one renames under their new names.

    Only on the two sheets that show those names. Stops if a name to replace isn't there, if the new name was
    already in use, or if the newer revision still has the old name, because figures could then be mixed up."""
    used = lambda x: {label for key in x if key[0] in RENAMED_SHEETS for label in key[2:4]}
    before, after = used(figures), used(newer)
    for name, new in names.items():
        if name not in before or new in before or new not in after or name in after:
            stop(f"product_notes.py says that \"{name}\" is now called \"{new}\", but the two revisions don't show that")
    return {(key[0], key[1], *(names.get(x, x) for x in key[2:4]), key[4]) if key[0] in RENAMED_SHEETS else key: value
            for key, value in figures.items()}


def compare(old, new, number, names=None):
    """What moved between two revisions: figures with their old and new amounts, and rows. names: what the newer one renames."""
    (old_figures, old_rows), (new_figures, new_rows) = old, new
    if names:
        old_figures = rename(old_figures, names, new_figures)
    # A sheet that only the newer revision has is named once, instead of listing all its figures as moved
    sheets = {key[0] for key in old_figures}
    new_sheets = sorted({key[0] for key in new_figures} - sheets)
    new_figures = {key: value for key, value in new_figures.items() if key[0] in sheets}
    moved = []
    for key in [*new_figures, *(k for k in old_figures if k not in new_figures)]:
        a, b = old_figures.get(key), new_figures.get(key)
        # Amounts count as moved from a cent: 1e-8 in $ millions and shares
        small = 1e-8 if "millions" in key[-1] or key[0] in ("Statement", "From City to normalized") else 0.005
        if a is None or b is None or abs(a - b) > small:
            moved.append((key, a, b))
    changed = 0
    for key in [*new_rows, *(k for k in old_rows if k not in new_rows)]:
        a, b = old_rows.get(key), new_rows.get(key)
        if a is None or b is None or abs(a["Amount, $"] - b["Amount, $"]) > 0.005:
            name = f"City row {key[1]}" if key[0] == "City" else f"Added by {key[2]}"
            moved.append((("Rows", name, key[3], "Amount, $"), a and a["Amount, $"], b and b["Amount, $"]))
        elif {k: v for k, v in a.items() if k != "Amount, $"} != {k: v for k, v in b.items() if k != "Amount, $"}:
            changed += 1
    summary = (f"{len(moved):,} {'figure' if len(moved) == 1 else 'figures'} moved, listed below." if moved else
               f"No figure moved. All {len(new_figures):,} figures on the other sheets, and the amounts of all {len(new_rows):,} rows, are the same as in revision {number - 1}.")
    summary += f" Rows with a different label, group or rule: {changed:,}." if changed else " No row has a different label, group or rule."
    if names:
        summary += " Figures with a new name were compared with the ones under the old name."
    if new_sheets:
        summary += f" New in this revision, with nothing to compare: the {' and '.join(new_sheets)} {'sheet' if len(new_sheets) == 1 else 'sheets'}."
    return {"moved": moved, "summary": summary, "new_sheets": new_sheets}


def made_on(path):
    """The date that a spreadsheet says it was made."""
    text = " ".join(str(c.value) for line in load_workbook(path, read_only=True)["Statement"].iter_rows(max_row=8) for c in line if c.value)
    found = re.search(r"made on (\d{4}-\d\d-\d\d)", text)
    if not found:
        stop(f"{path.name} doesn't say when it was made")
    return found[1]


def check_label(path, year, number):
    """Stop unless the year and revision number shown inside a spreadsheet are the ones expected."""
    book = load_workbook(path, data_only=True)
    opening = [str(c.value) for line in book["Statement"].iter_rows(max_row=8) for c in line if c.value]
    title = re.match(r"City of Toronto: (\d{4}) operating budget", opening[0])
    shown = next((m for m in (re.match(r"Revision (\d+), a draft made on", x) for x in opening) if m), None)
    if not title or title[1] != year:
        stop(f"the file should be for {year}, but its title is \"{opening[0]}\"")
    if not shown or shown[1] != str(number):
        stop(f"the file should be revision {number}, but it says {'revision ' + shown[1] if shown else 'no revision number'}")
    if "Changes" in book.sheetnames:
        newest = next((m[1] for line in book["Changes"].iter_rows(values_only=True) if (m := re.match(r"Revision (\d+), made on", str(line[0])))), None)
        if newest != str(number):
            stop(f"the file should be revision {number}, but the newest on its Changes sheet is {newest}")


def prepare(year, revision, made, folder):
    """Read a year's figures and words. Returns the number of rows, and two functions: one makes a file, one checks a file."""
    read = lambda name: list(csv.DictReader((ROOT / "output" / f"{year}.{name}.csv").open(encoding="utf-8-sig", newline="")))
    rows = read("normalized-budget")
    statement = {(x["item"], x["group"]): Decimal(x["amount"]) for x in read("statement")}
    rules = group_rows(rows, year)
    notes = year_notes(rows, rules, year)
    if set(notes["changes"]) != set(range(1, revision + 1)):
        stop(f"product_notes.py needs a list of changes for each {year} revision from 1 to {revision}, and no others")
    if set(shared.YEARS[year].get("renamed", {})) - set(range(2, revision + 1)):
        stop(f"product_notes.py renames lines in {year} revisions that don't have one before them, or don't exist yet: {sorted(shared.YEARS[year]['renamed'])}")
    agreed = max(re.findall(r"\d{4}-\d\d-\d\d", (ROOT / f"mappings/{year}.groups.csv").read_text(encoding="utf-8")))
    layout = {}

    def make(history):
        book, check = build(rows, rules, statement, notes, year, revision, history, agreed, made)
        layout.update(check)
        draft = folder / "new.xlsx"
        book.save(draft)
        ods = convert(draft, "ods", folder)
        add_view_settings(ods, book)
        # Read the values back from the finished .ods, not from the draft
        back = convert(ods, "xlsx", folder)
        return ods, back, verify(back, check, rows, statement)

    return len(rows), make, lambda path: verify(path, layout, rows, statement)


def check_draft(path, year, number, folder):
    """Stop unless a file is this revision, with the figures and rows that output/ gives now."""
    try:
        with zipfile.ZipFile(path) as parts:
            kind = parts.read("mimetype")
    except (zipfile.BadZipFile, KeyError):
        kind = None
    if kind != b"application/vnd.oasis.opendocument.spreadsheet":
        stop("the file isn't an .ods spreadsheet")
    _, make, check = prepare(year, number, datetime.now(TORONTO), folder)
    fresh = figures_in(make([])[1])
    try:
        back = convert(path, "xlsx", folder)
        check_label(back, year, number)
        check(back)
        difference = compare(fresh, figures_in(back), number)
    except (KeyError, IndexError, TypeError, ValueError, ArithmeticError) as problem:
        stop(f"the file isn't laid out like one that this script builds ({type(problem).__name__}: {problem})")
    if difference["new_sheets"]:
        stop(f"the file has figures on sheets that this script doesn't make: {difference['new_sheets']}")
    if difference["moved"]:
        key, want, got = difference["moved"][0]
        stop(f"the file's figures aren't the ones output/ gives. Number that differ: {len(difference['moved']):,}. The first is {key}: {got}, not {want}")


def publish(year, listed, reviewed):
    """Check that the latest draft is the file that was reviewed, then add it to the table of published revisions."""
    number = sum(x["year"] == year for x in listed) + 1
    path = PRODUCTS / f"{year}.pro-forma-normalized-statement.revision-{number}.ods"
    if not path.exists():
        stop(f"{path.name} hasn't been built")
    with tempfile.TemporaryDirectory() as folder:
        copy = Path(folder) / "listed.ods"
        shutil.copyfile(path, copy)
        sha256 = checksum(copy)
        if sha256 != reviewed:
            stop(f"{path.name} isn't the file that was reviewed. Its sha256 is {sha256}, not {reviewed}")
        check_draft(copy, year, number, Path(folder))
    if checksum(path) != sha256 or read_revisions() != listed:
        stop("the file or the list of revisions changed while it was being checked")
    row = {"year": year, "revision": number, "file": path.name, "sha256": sha256, "published_on": f"{datetime.now(TORONTO):%Y-%m-%d}"}
    rows = sorted([*listed, row], key=lambda x: (x["year"], int(x["revision"])))
    with REVISIONS.open("w", encoding="utf-8", newline="") as file:
        writer = csv.DictWriter(file, REVISION_COLUMNS, lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)
    print(f"{path.name} matches output/, and is now listed as published, sha256 {sha256}")


def main():
    year, *more = sys.argv[1:] or [""]
    if year not in shared.YEARS or more[:1] not in ([], ["--published"]) or len(more) > 2:
        sys.exit(f"Usage: export_products.py YEAR [--published SHA256]. Years with notes: {', '.join(sorted(shared.YEARS))}.")
    if more and not re.fullmatch(r"[0-9a-f]{64}", "".join(more[1:])):
        stop("--published needs the sha256 of the reviewed file, as 64 digits and small letters. Take it from the review, not from the file")
    check_words()
    listed = read_revisions()
    if more:
        return publish(year, listed, more[1])
    earlier = [x for x in listed if x["year"] == year]
    revision = len(earlier) + 1
    target = PRODUCTS / f"{year}.pro-forma-normalized-statement.revision-{revision}.ods"
    if target.name in {x["file"] for x in listed}:
        stop(f"{target.name} was published, so it can't be written over")

    made = datetime.now(TORONTO)
    with tempfile.TemporaryDirectory() as folder:
        folder = Path(folder)
        count, make, _ = prepare(year, revision, made, folder)
        names = shared.YEARS[year].get("renamed", {})
        history, before = [], None
        for x in earlier:
            copy = folder / f"published-{x['revision']}.ods"
            shutil.copyfile(PRODUCTS / x["file"], copy)
            copy = convert(copy, "xlsx", folder)
            figures = figures_in(copy)
            history.append((int(x["revision"]), made_on(copy), before and compare(before, figures, int(x["revision"]), names.get(int(x["revision"])))))
            before = figures
        # The Changes sheet needs the new figures, so build once to get them, then again with the sheet
        difference = compare(before, figures_in(make([])[1]), revision, names.get(revision)) if before else None
        ods, back, checked = make([*history, (revision, f"{made:%Y-%m-%d}", difference)])
        if before and compare(before, figures_in(back), revision, names.get(revision)) != difference:
            stop("the finished file's figures aren't the ones on its Changes sheet")
        read_revisions()
        sha256 = checksum(ods)
        shutil.copyfile(ods, target)
    print(f"{target.relative_to(ROOT)}, made {made:%Y-%m-%d %H:%M}: {count:,} rows and {checked} totals match output/")
    print(f"sha256 {sha256}")
    if difference:
        print(difference["summary"])


if __name__ == "__main__":
    main()
