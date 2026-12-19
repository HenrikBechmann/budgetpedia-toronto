"""Build a formatted spreadsheet (.ods) of one year's pro forma normalized statement.

    .venv/bin/python scripts/export_products.py 2026

Reads   output/{year}.normalized-budget.csv and output/{year}.statement.csv
        mappings/{year}.groups.csv   the approved grouping rules
Writes  data/products/{year}.pro-forma-normalized-statement.ods

Totals in the file are formulas over its Rows sheet. Before writing, the script
reads the calculated values back and compares them with output/. If anything
differs, it stops and writes nothing. Needs LibreOffice.

The Statement sheet shows the date and time that the spreadsheet was made, in Toronto
time, because there can be several versions in a day. The figures have their own date.

The notes and open items in this file describe 2026 only.
"""

import csv
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile
from collections import defaultdict
from datetime import datetime
from decimal import Decimal
from pathlib import Path
from zoneinfo import ZoneInfo

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.utils.cell import coordinate_to_tuple

ROOT = Path(__file__).resolve().parent.parent
SOFFICE = shutil.which("soffice") or "/Applications/LibreOffice.app/Contents/MacOS/soffice"
CREDIT = "Budgetpedia (Henrik Bechmann)"

NAVY, GREY, PALE, BAND = "1F3A5F", "595959", "EEF2F7", "D9E2EC"
MILLIONS = '#,##0.0;-#,##0.0;"–"'
DOLLARS = '#,##0.00;-#,##0.00;"–"'
COUNT = '#,##0;-#,##0;"–"'
PERCENT = '0.0%;-0.0%;"–"'
THIN, MEDIUM = Side(style="thin", color="808080"), Side(style="medium", color=NAVY)
DOUBLE = Side(style="double", color=NAVY)

# Plain names for the approved rules, in the order shown on the bridge
STEPS = [
    ("Add the surpluses of Water, Waste and Parking", ["J01", "J02", "J03"],
     "The City's file leaves out where these surpluses go: capital projects and, for Parking, partly a dividend to the City."),
    ("Debt principal", ["J04"], "Repaying a loan isn't a cost. The 58% share is an estimate."),
    ("Money put into reserves", ["C02", "C03", "C04"], "The City is setting its own money aside."),
    ("Money taken from reserves", ["C01"], "The City is using its own savings. It isn't new revenue."),
    ("Provincial gas tax", ["J05"], "Provincial money that only passes through a reserve fund, so it counts as revenue."),
    ("Contributions to capital already in the file", ["C05"], "Money moved to the City's own capital budget."),
    ("Parking Authority dividend", ["C12"], "Paid by one part of the City to another."),
    ("Charges between City divisions", ["C06"], "One division pays another. Counting both sides would count the cost twice."),
    ("Recoveries and supplier discounts", ["C07", "C08", "C09"], "Shown as a reduction in cost, not as revenue."),
    ("Toronto Water's payment to the conservation authority", ["C18"], "The file lists it twice. It is now counted once."),
    ("Rebates, refunds and uncollected tax", ["C10", "C11", "C13"], "Shown as a reduction in revenue, not as a cost."),
    ("Corporate costs and fees listed on the opposite side", ["C14", "C15", "C16"],
     "For example, the costs of collecting a tax now reduce that tax revenue."),
]

REVENUE = [
    ("Property tax", "The property tax levy and supplementary taxes, less tax that isn't expected to be collected."),
    ("Provincial support", "Provincial subsidies, plus $91.6M of gas tax that the City shows as a reserve draw."),
    ("Federal support", "Federal subsidies. About three quarters is for child care."),
    ("User fees and licences", "Transit fares, waste fees after rebates, licences, permits and other fees."),
    ("Sale of water", "Water and wastewater charges."),
    ("Land transfer tax", "The City's own tax on property sales."),
    ("All other revenue", "Investment income, fines, hotel and vacant home taxes, payments in lieu of tax, development charges, Planning Act money and smaller items."),
]
EXPENSE = [
    ("Direct service costs", "Salaries, benefits, materials and equipment, plus insurance, rentals, phones, training, travel and the property tax the City pays."),
    ("Outsourcing", "Services bought from others. Child care is the largest part. Includes $324.0M of hotel rent and per diems for people who need housing, and $616.4M that the City labels only \"Other Expenses\"."),
    ("Grants and transfers", "Payments to people and organizations, including social assistance and housing."),
    ("Debt interest", "An estimate: 42% of the City's single line for debt charges."),
    ("Offsets", "Costs recovered from others, supplier discounts and similar items. They reduce expenses."),
]
TRANSFERS = [
    ("To capital", "Operating money used for capital projects, including the Water and Waste surpluses."),
    ("Debt principal", "Repayment of borrowing. An estimate: 58% of the City's line for debt charges."),
    ("Parking Authority dividend", "Paid by the Parking Authority and received by the City, so it comes to zero."),
]

RULE_NAMES = {
    "E01": "Charges between City divisions, and the matching recoveries",
    "E02": "Recoveries, supplier discounts and fees listed among corporate expenses",
    "E03": "Interest share of debt charges (estimate)",
    "E04": "Property assessment services",
    "E05": "Household stabilization",
    "E06": "Insurance, rentals, phones, realty taxes, postage, training, travel and meetings",
    "E07": "The rest of the City's Service And Rent category, including child care, hotel rent and per diems",
    "E08": "The rest of the City's Other Expenditures category",
    "E09": "Salaries, benefits, materials, supplies and equipment",
    "E10": "Payments in lieu of property tax",
    "R01": "Vacant home tax and other taxes (the City labels this row \"Tax Levy\")",
    "R02": "Land transfer tax",
    "R03": "Hotel tax and sign tax",
    "R04": "Less: hotel tax passed on",
    "R05": "Property tax levy and supplementary taxes",
    "R06": "Less: tax billed but not expected to be collected",
    "R07": "Provincial subsidies",
    "R08": "Provincial gas tax",
    "R09": "Federal subsidies",
    "R10": "Sale of water",
    "R11": "Less: waste fee rebates and refunds",
    "R12": "User fees, licences and permits",
    "R13": "Investment income",
    "R14": "Fines and penalties",
    "R15": "Payments in lieu of tax",
    "R16": "Development charges",
    "R17": "Less: costs of collecting taxes and earning investment income",
    "R18": "Miscellaneous revenue and other subsidies",
    "R19": "Donations",
    "R20": "Planning Act money from developers",
}

# Title, formula over the Rows sheet, what was assumed, what changes if it's wrong
OPEN_ITEMS = [
    ("Estimates", None, None, None),
    ("Interest share of debt charges", ("line", "Debt interest", 1),
     "The City's file has one line for debt charges. We count 42% as interest, based on the payment schedule in the City's 2025 financial report (PDF p. 58).",
     "A chart in the budget book suggests about 44% (PDF p. 88). The operating surplus would be about $20M lower."),
    ("Where the provincial gas tax is", ("line_rule", "R08", -1),
     "No 2026 row names it. We took it from row 6070, a reserve draw. The amount is in the budget book (PDF p. 267).",
     "It could be in row 6071 instead. The totals would be the same."),
    ("Who pays, or what it's for", None, None, None),
    ("Outsourcing labelled only \"Other Expenses\"", ("expense_item", "Other Expenses", 1),
     "We count it as outsourcing. TTC ($348.9M) and Police ($84.9M) are the largest amounts.",
     "Some could belong in another expense group. Total expenses wouldn't change."),
    ("Revenue with no named payer", ("revenue_items", ("Sundry Revenue", "Contrib - Other", "Cont-Others"), -1),
     "We count it as outside revenue. The labels are only \"Sundry Revenue\", \"Contrib - Other\" or \"Cont-Others\". Includes the next three items.",
     "The surplus would be lower by any part that came from City reserves. If another City program paid some of it, revenues and expenses would fall equally."),
    ("Transportation Services contribution", ("row", "17663", -1),
     "We count it as outside revenue. The budget notes suggest street furniture income, but don't name the payer.",
     "If it came from a City reserve, the surplus would be lower by this amount. If another City program paid it, revenues and expenses would fall equally."),
    ("FIFA World Cup contribution", ("row", "683", -1),
     "We count it as outside revenue. The budget notes don't name a payer.", "As above."),
    ("FIFA World Cup sundry revenue", ("row", "686", -1),
     "We count it as outside revenue. The label is only \"Sundry Revenue\".", "As above."),
    ("Money drawn from reserves", ("line", "Contributions from reserves", -1),
     "We count it as the City's own savings. The labels say only \"Reserves\" or \"Res Fund\".",
     "Any outside money in it would raise revenues and the surplus."),
    ("Exhibition Place recoveries", ("row", "3665", -1),
     "The City labels it a recovery, so it reduces expenses.",
     "If it is ordinary income, revenues and expenses would both rise by this amount."),
    ("CreateTO's budget", ("row", "1981", -1),
     "We count it as outside revenue. Some of it is recovered from the City's own capital projects.",
     "The part paid by City programs would come out of both revenues and expenses. The part paid from capital would lower the surplus."),
    ("Transfer to local boards and agencies", ("row", "6069", 1),
     "Almost certainly the City's yearly investment in Toronto Hydro, an outside organization, so it stays an expense. The row doesn't name Hydro.",
     "If it is an investment and not a cost, expenses would be lower and the surplus higher by this amount."),
    ("Savings from unfilled jobs", ("item", "Vacancy Adjustments", -1),
     "The City subtracts these from salaries, in 195 rows labelled \"Vacancy Adjustments\". We left them that way. That they are expected savings is our reading of the label.",
     "They are part of the budget either way. If the savings don't happen, actual costs would be higher."),
    ("Income credits", ("row", "12900", -1),
     "One negative row that lowers grants and transfers. The file doesn't explain it. We left it where the City put it.",
     "If it belongs elsewhere, grants and transfers would be higher by this amount."),
    ("Negative pay in the corporate accounts", ("row", "6029", -1),
     "One negative row, labelled as regular pay, that lowers direct service costs. Neither the file nor the budget book explains it.",
     "If it belongs elsewhere, direct service costs would be higher by this amount."),
    ("Judgements about the circle around the City", None, None, None),
    ("Staff costs charged to capital projects", ("contra", None, -1),
     "The City already subtracts these from expenses. We left them that way.",
     "Treated as a transfer from capital, expenses would be higher and the surplus lower by this amount."),
    ("Reserves for running costs", ("rule", "C02", 1),
     "Money set aside for insurance, vehicles and sick leave. We count it as a transfer to reserves.",
     "Counted as a cost, expenses would be higher and the surplus lower by this amount."),
    ("Development charges", ("item", "Cont Frm Dev Chg Rf", -1),
     "Counted as revenue. Developers pay it, and it only passes through a reserve fund.",
     "Counted as money drawn from reserves, as the City does, the surplus would be lower by this amount."),
    ("Planning Act money", ("item", "Cont Frm Plan Act Rf", -1),
     "Counted as revenue, like development charges. It is restricted: the City can't spend it freely.", "As above."),
    ("Hotel rent and per diems for people who need housing", ("expense_items", ("Motel/Hotel Rent Chg", "Welfar Per Diem Cost"), 1),
     "Counted as outsourcing, because the City buys a service. The per diem label doesn't say who is paid.",
     "Counted as grants and transfers, it would move between expense groups. Total expenses wouldn't change."),
    ("Tax grants to developers", ("row", "6047", 1),
     "Counted as an expense, because they go to outside parties and the City budgets them as a cost.",
     "Treated as a rebate, revenues and expenses would both be lower by this amount. The surplus wouldn't change."),
    ("Property tax the City may pay itself", 52.9,
     "City programs budget this for property tax and payments in lieu of it. We left it in.",
     "The part that comes back to the City would come out of both revenues and expenses."),
    ("Toronto Community Housing", 342.2,
     "The City's file covers only the City's support, not the housing corporation's full $672.1M budget (budget book, PDF p. 151). No row names it.",
     "Including the whole corporation would raise both revenues and expenses."),
]


def stop(message):
    sys.exit(f"STOPPED, nothing written: {message}")


def group_rows(rows, year):
    """Take each row's group from output/, and check the groups against the approved rules."""
    with (ROOT / f"mappings/{year}.groups.csv").open(encoding="utf-8-sig", newline="") as file:
        rules = [(x["rule_id"], x["match_adj_type"], x["reason"], x["group"], int(x["expected_rows"]), Decimal(x["expected_amount"]))
                 for x in csv.DictReader(file)]
    if {x[0] for x in rules} != set(RULE_NAMES):
        stop("the grouping rules don't match the plain names in this script")
    approved, seen = {x[0]: (x[1], x[3]) for x in rules}, defaultdict(lambda: [0, Decimal(0)])
    for row in rows:
        row["group_rule"] = row["group_rule_id"]
        row["line"] = row["adj_category"] if row["adj_type"] == "transfer" else row["group"]
        if row["adj_type"] == "transfer":
            if row["group"] or row["group_rule"]:
                stop(f"row {row['source_row'] or row['entry_id']} is a transfer, but has a group")
            continue
        if approved.get(row["group_rule"]) != (row["adj_type"], row["group"]):
            stop(f"the group of row {row['source_row'] or row['entry_id']} doesn't follow its rule")
        seen[row["group_rule"]][0] += 1
        seen[row["group_rule"]][1] += Decimal(row["amount"])
    for rule_id, _, _, _, count, amount in rules:
        if seen[rule_id] != [count, amount]:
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


def header(ws, row, names, numeric):
    for i, name in enumerate(names, 1):
        ref = f"{get_column_letter(i)}{row}"
        put(ws, ref, name, bold=True, color="FFFFFF", fill=NAVY, wrap=True, align="right" if i in numeric else "left",
            indent=1 if i - 1 in numeric and i not in numeric else 0)
    height(ws, row, *((name, ws.column_dimensions[get_column_letter(i)].width * 0.85) for i, name in enumerate(names, 1)))


def build(rows, rules, year, produced_on, agreed, made):
    n = len(rows) + 1
    col = {k: f"Rows!${c}$2:${c}${n}" for k, c in zip(
        ("row", "program", "service", "activity", "side", "category", "sub", "item", "amount",
         "type", "line", "group_rule", "rule", "kind"), "ABCDEFGHIJKLMN")}

    def total(*pairs):
        return f"SUMIFS({col['amount']}," + ",".join(f'{col[k]},{v}' for k, v in pairs) + ")"

    q = lambda s: '"' + s.replace('"', '""') + '"'
    wb = Workbook()
    wb.remove(wb.active)
    check = {}

    # Statement
    widths = [44, 14, 12, 78]
    ws, r = sheet(wb, "Statement", f"City of Toronto: {year} operating budget, pro forma normalized statement", [
        "The City's approved budget, rearranged into an ordinary income statement (\"normalized\"). It is our version and partly estimated (\"pro forma\"). "
        "The City didn't produce it. It counts money that comes into or goes out of the City as a whole, and shows money moved between the City's own accounts separately.",
        f"$ millions. Draft. This version was made on {made:%Y-%m-%d at %H:%M} (Toronto time), from figures of {produced_on}. Source: the City's {year} detailed budget (its approved operating budget spreadsheet), "
        f"{sum(x['row_kind'] == 'published' for x in rows):,} rows, plus {sum(x['row_kind'] == 'journal' for x in rows)} added by us. "
        "These are budgeted amounts, not actual spending.",
        f"Made by {CREDIT}, with an AI assistant (Claude). Separate AI reviews checked the figures and our changes against the City's file, "
        "but not the notes in this spreadsheet. No separate person has checked it.",
    ], widths, landscape=False)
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
                 f"=B{r}/B${end}", key=(type_, label))
        return line(total_label, f"=SUM(B{first}:B{end - 1})", "", f"=SUM(C{first}:C{end - 1})", "total", (type_, None))

    rev = block("Revenues", REVENUE, "revenue", "-", "Total revenues")
    r += 1
    exp = block("Expenses", EXPENSE, "expense", "", "Total expenses")
    r += 1
    surplus = line("Operating surplus", f"=B{rev}-B{exp}", "Revenues from outside the City, less expenses paid outside the City.", None, "result", "surplus")
    r += 1
    section("Net internal transfers: where the surplus goes")
    t = lambda label: f"={total(('type', q('transfer')), ('line', q(label)))}/1000000"
    a = line("Contributions to reserves", t("Contributions to reserves"),
             "Money set aside. Includes $458.8M from special property tax levies for transit and housing.", key=("transfer", "Contributions to reserves"))
    b = line("Contributions from reserves", t("Contributions from reserves"),
             "Money drawn from reserves for this budget. Leaves out gas tax, development charges and Planning Act money, which count as revenue.", key=("transfer", "Contributions from reserves"))
    net = line("Net reserves", f"=B{a}+B{b}", "Negative: this budget takes more out of reserves than it puts in.", None, "sub", "net reserves")
    others = [line(x, t(x), note, key=("transfer", x)) for x, note in TRANSFERS]
    nt = line("Net internal transfers", f"=B{net}+SUM(B{others[0]}:B{others[-1]})", "", None, "total", ("transfer", None))
    r += 1
    line("Balance", f"=ROUND(B{surplus}-B{nt},3)", "Operating surplus less net internal transfers. The exact figure is 24 cents, from rounding in the City's file.", None, "result", "zero")
    r += 1
    for text in (
        "Charges between City divisions aren't shown. The charges ($322.6M) and the matching recoveries come to zero.",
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
    widths = [50, 13, 13, 14, 15, 70, 15]
    ws, r = sheet(wb, "From City to normalized", "From the City's totals to ours", [
        "Each step moves amounts between columns, or adds an amount that is missing from the City's file. $ millions. "
        "To see the rows behind a step, filter the Rows sheet on its change rules. Rules D01 and D02 mark rows left as the City has them.",
        "The City's file doesn't balance: revenues are $1,179.0M higher than expenses. The first step explains why.",
    ], widths)
    header(ws, r, ["Step", "Revenues", "Expenses", "Internal transfers", "Left to explain", "Why", "Change rules"], {2, 3, 4, 5})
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
        put(ws, f"G{r}", rules_used, color=GREY, **{**o, "bold": False})
        height(ws, r, (why, widths[5]), (label, widths[0]))
        r += 1

    bridge("The City's detailed budget", [f"=-{city('Revenues')}/1000000", f"={city('Expenses')}/1000000", 0], "As published.", "total")
    for label, ids, why in STEPS:
        rev_f = "-(" + "+".join(f"{total(('rule', q(i)), ('type', q('revenue')))}-{city('Revenues', ('rule', q(i)))}" for i in ids) + ")"
        exp_f = "+".join(f"{total(('rule', q(i)), ('type', q('expense')))}-{city('Expenses', ('rule', q(i)))}" for i in ids)
        tra_f = "+".join(total(("rule", q(i)), ("type", q("transfer"))) for i in ids)
        bridge(label, [f"={rev_f}/1000000", f"=({exp_f})/1000000", f"=({tra_f})/1000000"], why, rules_used=", ".join(ids))
    end = r
    bridge("Normalized", [f"=SUM({c}{start}:{c}{end - 1})" for c in "BCD"], "Matches the Statement sheet.", "total")
    for c, k in zip("BCD", ("revenue", "expense", "transfer")):
        check[("From City to normalized", f"{c}{end}")] = (k, None)
    put(ws, f"A{r + 1}", "Development charges ($53.7M) and Planning Act money ($1.3M) aren't steps. The City lists them under revenues as reserve draws, and we keep them in revenue.", color=GREY, italic=True)
    ws.freeze_panes = f"B{start}"

    # Groups
    widths = [26, 72, 16, 12, 12]
    ws, r = sheet(wb, "Inside each group", "What each group is made of", [
        f"The grouping rules as of {agreed}. They may still be refined. $ millions.",
        "To see the rows behind a line, filter the Rows sheet on its group rule.",
    ], widths)
    header(ws, r, ["Group", "What's in it", "$ millions", "Rows", "Rule"], {3, 4})
    r += 1
    top = r
    for group, type_, sign in ([(g, "revenue", "-") for g, _ in REVENUE] + [(g, "expense", "") for g, _ in EXPENSE]
                               + [("Internal charges", "expense", "")]):
        mine = [x for x in rules if x[3] == group and x[1] == type_]
        mine.sort(key=lambda x: -abs(x[5]))
        first = r
        for rule in mine:
            put(ws, f"A{r}", group if r == first else None, bold=True, color=NAVY, top=THIN if r == first else None)
            put(ws, f"B{r}", RULE_NAMES[rule[0]], wrap=True, top=THIN if r == first else None)
            put(ws, f"C{r}", f"={sign}{total(('group_rule', f'$E{r}'))}/1000000", MILLIONS, top=THIN if r == first else None)
            put(ws, f"D{r}", f"=COUNTIF({col['group_rule']},$E{r})", COUNT, color=GREY, top=THIN if r == first else None)
            put(ws, f"E{r}", rule[0], color=GREY, indent=1, top=THIN if r == first else None)
            height(ws, r, (RULE_NAMES[rule[0]], widths[1]))
            check[("Inside each group", f"C{r}")] = ("rule", rule[0], sign)
            r += 1
        if len(mine) > 1:
            put(ws, f"B{r}", "Total", bold=True, fill=PALE, align="right")
            put(ws, f"C{r}", f"=SUM(C{first}:C{r - 1})", MILLIONS, bold=True, fill=PALE)
            put(ws, f"D{r}", f"=SUM(D{first}:D{r - 1})", COUNT, color=GREY, fill=PALE)
            put(ws, f"E{r}", None, fill=PALE)
            check[("Inside each group", f"C{r}")] = (type_, group)
            r += 1
    ws.freeze_panes = f"A{top}"

    # Categories
    widths = [42, 10, 22, 22, 22, 22]
    ws, r = sheet(wb, "By City category", "How the City's categories were treated", [
        "Dollars and cents, with the City's signs: expenses positive, revenues negative. Each City line adds across to its total.",
        "The City's category Other Revenue is much broader than our All other revenue. It also holds property tax, the land transfer tax and water sales.",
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
    for label, ids in (("Surpluses of Water, Waste and Parking", ["J01", "J02", "J03"]), ("Debt charges split into interest and principal", ["J04"]),
                       ("Provincial gas tax taken from a reserve draw", ["J05"])):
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
    header(ws, r, ["Item", "$ millions", "What we assumed", "If that's wrong"], {2})
    r += 1
    top = r
    for label, source, assumed, wrong in OPEN_ITEMS:
        if assumed is None:
            for c in "ABCD":
                put(ws, f"{c}{r}", label if c == "A" else None, bold=True, color=NAVY, fill=BAND)
            ws.row_dimensions[r].height = 18
            r += 1
            continue
        if isinstance(source, tuple):
            kind, value, sign = source
            s = "-" if sign < 0 else ""
            if kind in ("revenue_items", "expense_items"):
                parts = "+".join(total(("item", q(v)), ("type", q(kind.partition("_")[0]))) for v in value)
                formula = f"={s}({parts})/1000000"
            elif kind == "contra":
                formula = f"=-({total(('item', q('Contra-Cap-S&B')))}+{total(('item', q('Contra-Cap-Othr')))})/1000000"
            else:
                field = {"line_rule": "group_rule", "expense_item": "item"}.get(kind, kind)
                condition = (field, value if kind == "row" else q(value))
                more = [("type", q("expense"))] if kind == "expense_item" else []
                formula = f"={s}{total(condition, *more)}/1000000"
            check[("Open items", f"B{r}")] = ("open", kind, value, sign)
        else:
            formula = source
        put(ws, f"A{r}", label, bold=True, wrap=True, bottom=THIN)
        put(ws, f"B{r}", formula, MILLIONS, bottom=THIN, color="0000FF" if not isinstance(source, tuple) else "000000")
        put(ws, f"C{r}", assumed, wrap=True, bottom=THIN, indent=1)
        put(ws, f"D{r}", wrong, wrap=True, bottom=THIN)
        height(ws, r, (assumed, 68), (wrong, 70), (label, 36))
        r += 1
    put(ws, f"A{r + 1}", "Figures in blue were typed in from our notes and the budget book. The others are calculated from the Rows sheet.", color=GREY, italic=True)
    ws.freeze_panes = f"B{top}"

    # Rows
    ws = wb.create_sheet("Rows")
    names = ["City row", "Program", "Service", "Activity", "City side", "City category", "City sub-category", "Commitment item", "Amount, $",
             "Counted as", "Statement line", "Group rule", "Change rule", "Source"]
    header(ws, 1, names, {1, 9})
    ws.row_dimensions[1].height = 32  # two lines, in case a heading wraps
    # Short headings need about 5 units more than their text, for the filter button in Google Sheets
    for i, w in enumerate([14, 46, 46, 34, 15, 40, 40, 26, 19, 17, 27, 17, 18, 14], 1):
        ws.column_dimensions[get_column_letter(i)].width = w
    font, added = Font(name="Arial", size=9), PatternFill("solid", fgColor="FFF6DD")
    for r, x in enumerate(rows, 2):
        journal = x["row_kind"] == "journal"
        values = [int(x["source_row"]) if x["source_row"] else None, x["program"], x["service"], x["activity"], x["expense_revenue"],
                   x["category"], x["sub_category"], x["commitment_item"], float(x["amount"]), x["adj_type"], x["line"], x["group_rule"],
                   x["entry_id"] if journal else x["rule_id"], "Added" if journal else "City"]
        for i, value in enumerate(values, 1):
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
        if key == "zero":
            want = Decimal(0)
        elif key == "surplus":
            want = -statement["Operating surplus", ""]
        elif key == "net reserves":
            want = statement["Net reserves", ""]
        elif key[0] == "signed":
            want, scale = named[key[1]], 1
        elif key[0] == "city":
            want, scale = amount(lambda x: x["row_kind"] == "published" and x["expense_revenue"] == key[1]), 1
        elif key[0] == "open":
            match = {
                "line": lambda x: x["line"] == key[2],
                "line_rule": lambda x: x["group_rule"] == key[2],
                "item": lambda x: x["commitment_item"] == key[2],
                "expense_item": lambda x: x["commitment_item"] == key[2] and x["adj_type"] == "expense",
                "revenue_items": lambda x: x["commitment_item"] in key[2] and x["adj_type"] == "revenue",
                "expense_items": lambda x: x["commitment_item"] in key[2] and x["adj_type"] == "expense",
                "rule": lambda x: x["rule_id"] == key[2],
                "row": lambda x: x["source_row"] == key[2],
                "contra": lambda x: x["commitment_item"].startswith("Contra-Cap"),
            }[key[1]]
            want = amount(match) * key[3]
        elif key[0] == "rule":
            want = amount(lambda x: x["group_rule"] == key[1]) * (-1 if key[2] else 1)
        else:
            want = named[key[0]] if key[1] is None else statement[(items[key[0]], key[1]) if key[0] in items else (key[1], "")]
            sign = -1 if key[0] == "revenue" else 1
        got = book[title][ref].value
        if got is None or abs(Decimal(str(got)) * scale - want * sign) > Decimal("0.01"):
            stop(f"{title}!{ref} shows {got}, but output/ gives {want * sign / scale}")
    return len(check)


def main():
    if sys.argv[1:] != ["2026"]:
        sys.exit("Usage: export_products.py 2026. The notes in this script cover only 2026.")
    year = sys.argv[1]
    read = lambda name: list(csv.DictReader((ROOT / "output" / f"{year}.{name}.csv").open(encoding="utf-8-sig", newline="")))
    rows = read("normalized-budget")
    statement = {(x["item"], x["group"]): Decimal(x["amount"]) for x in read("statement")}
    rules = group_rows(rows, year)
    changes = {x["entry_id"] or x["rule_id"] for x in rows}
    covered = {i for _, ids, _ in STEPS for i in ids} | {"C17", "C19", "D01", "D02"}
    if changes != covered:
        stop(f"the bridge doesn't cover these rules: {sorted(changes ^ covered)}")

    agreed = max(re.findall(r"\d{4}-\d\d-\d\d", (ROOT / f"mappings/{year}.groups.csv").read_text(encoding="utf-8")))
    made = datetime.now(ZoneInfo("America/Toronto"))
    book, check = build(rows, rules, year, rows[0]["produced_on"], agreed, made)
    with tempfile.TemporaryDirectory() as folder:
        folder = Path(folder)
        draft = folder / f"{year}.pro-forma-normalized-statement.xlsx"
        book.save(draft)
        ods = convert(draft, "ods", folder)
        add_view_settings(ods, book)
        # Read the values back from the finished .ods, not from the draft
        checked = verify(convert(ods, "xlsx", folder), check, rows, statement)
        target = ROOT / "data/products" / ods.name
        target.parent.mkdir(exist_ok=True)
        shutil.copyfile(ods, target)
    print(f"{target.relative_to(ROOT)}, made {made:%Y-%m-%d %H:%M}: {len(rows):,} rows; {checked} totals match output/")


if __name__ == "__main__":
    main()
