"""Check every amount and percentage in the dashboard's About against the data (D-02).

Usage (from the project root): .venv/bin/python scripts/check_about.py
export_dashboard.py also runs it, so a figure that has gone out of date stops the dashboard's build.

The words are in web/dashboard/src/about.md, which Henrik approves. This script never changes them. Each amount and
percentage there must be in one of two lists below:
- calculated(): a phrase, and the figures that belong in it, worked out from output/, data/summaries/ or mappings/;
- DOCUMENTS: a phrase with figures that come from a document, with the words as printed, the file and the PDF page. The
  figures are worked out from those words, and the words are looked for on that page. The PDFs aren't in git: without
  them, that look is skipped, and the script says so. If only some are here, a missing one is an error.
It stops if a phrase isn't there with its right figures, or if an amount or percentage is in neither list.
It also checks the 2% inflation assumed for 2026 in support.ts. It writes nothing.
"""
import csv
import re
import sys
from collections import defaultdict
from decimal import Decimal as D
from functools import cache
from pathlib import Path

from export_dashboard import YEARS

repo = Path(__file__).resolve().parent.parent
ABOUT = repo / "web/dashboard/src/about.md"
SUPPORT = repo / "web/dashboard/src/support.ts"
FIGURE = re.compile(r"\$\d[\d,]*(?:\.\d+)?|\d[\d,]*(?:\.\d+)?(?=%| points)")

VARIANCE = "data/operating budget variances/{}.Operating Variance Report Year Ended December 31.backgroundfile-{}.pdf"
BOOK_2026 = "data/budget books/2026.8f04-2026-City-of-Toronto-Budget-Summary.pdf"
# Figures that aren't in our data. For each: the phrase; the words as printed that hold its figures, each with the file and
# the PDF page; and the phrase's figures, worked out from the numbers in those words (n), in their order
DOCUMENTS = [
    ("{}% in Henrik Bechmann's 2021 article", [("the 27.87% figure", "data/articles/Staff kpi.sha256.pdf", 1)],
     lambda n: [f"{n[0]}"]),
    # The table's column of actual figures, in thousands of dollars, after the budget
    ("in 2021, when {} million came in", [("Recovery 1,518,975 1,578,297", VARIANCE.format(2021, 228258), 19)],
     lambda n: [m(n[1] * 1000)]),
    # The same report's pp. 17 and 21 have $867.4 million. docs/2022-budget-restated.md says why we use this one
    ("in 2022, of which {} million had come in", [("COVID-19 support funding of $850.3 million", VARIANCE.format(2022, 237914), 1)],
     lambda n: [f"${n[-1]}"]),
    ("in 2023, of which {} million had come in",
     [("the City received $109.9 million in intergovernmental funding support", VARIANCE.format(2023, 247403), 2)],
     lambda n: [f"${n[0]}"]),
    ("{} million and {} million, which the City had asked for",
     [("The City has requested that the federal government provide additional funding of $45.4 million",
       "data/budget books/2019.968e-2019-Toronto-Budget-Public-Book.pdf", 109),
      ("a request of $76.9 million to the Government of Canada",
       "data/budget books/2020.8de8-2020-city-of-toronto-budget-public-book.pdf", 199)],
     lambda n: [f"${v}" for v in n]),
    # The book has no $342.2 million: it's the sum of the City's four amounts for 2026, and the total less other revenues
    ("Its own 2026 budget is {} million, of which {} million comes from the City",
     [("Gross Expenditures $672.1", BOOK_2026, 151), ("City Base Funding $332.6", BOOK_2026, 151),
      ("City Reserve Repayment $ 3.3", BOOK_2026, 151), ("Bridge Funding TCHC $ 5.1", BOOK_2026, 151),
      ("Bridge Funding TSHC $ 1.2", BOOK_2026, 151)],
     lambda n: [f"${n[0]}", f"${sum(n[1:])}"]),
    # The schedule of payments (principal, interest) gives 40%. The year's own report takes the principal out of the
    # budget's debt charges, $968.5 million, which leaves 43%. Both in millions of dollars
    ("came out {} points low for 2025",
     [("2025 $ 655 $ 439", "data/financial reports/2024.9515-2024-City-of-Toronto-Financial-Report.pdf", 60),
      ("Debt principal repayments (552)", "data/financial reports/2025.8df0-2025-CoT-Annual-Financial-Report.pdf", 12)],
     lambda n: [str(int(pc(interest_share(2025), 0)) - int(pc(n[2] / (n[1] + n[2]), 0)))]),
]
# The 2025 net budgets as the 2026 budget book gives them, in thousands of dollars (PDF p. 262)
RESTATED_2025 = {"Transportation Services": D(329258), "Toronto Police Service": D(1339044)}


def read(p):
    with open(repo / p, encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


@cache
def rows(y):
    return read(f"output/{y}.normalized-budget.csv")


def add(y, test):
    """The rows of a year that pass the test, added up."""
    return sum((D(r["amount"]) for r in rows(y) if test(r)), D(0))


def one(values, what):
    """The one value that every year shares, or a stop."""
    if len(set(values)) != 1:
        raise SystemExit(f"check_about.py: {what} isn't the same in every year: {sorted(set(values))}")
    return values[0]


m = lambda v: f"${v / 1000000:,.1f}"       # dollars, as millions
b = lambda v: f"${v / 1000000000:,.1f}"    # dollars, as billions
pc = lambda v, places=1: f"{v * 100:.{places}f}"


def calculated():
    """(phrase with {} for each figure, the figures) for everything that the data can give."""
    operating = lambda r: r["adj_type"] in ("revenue", "expense")
    published = lambda r: r["row_kind"] == "published"
    on = lambda side: lambda r: published(r) and r["expense_revenue"] == side
    kind = lambda *names: lambda r: r["adj_type"] == "transfer" and r["adj_category"] in names
    surplus = {y: -add(y, operating) for y in YEARS}
    gas = one([-add(y, lambda r: r["adj_type"] == "revenue" and r["adj_category"] == "Provincial gas tax") for y in YEARS], "the gas tax")
    invest = one([add(y, kind("Investments")) for y in (2025, 2026)], "the investment")
    if any(add(y, kind("Investments")) for y in range(2019, 2025)):
        raise SystemExit("check_about.py: there is an investment before 2025")
    left_out = [-add(y, published) for y in range(2022, 2027)]
    covid = {y: -add(y, lambda r: r["group"] == "Expected COVID-19 support") for y in range(2021, 2024)}
    out = [
        ("an investment of {} million a year", [f"${invest / 1000000:.0f}"]),
        ("the provincial gas tax, {} million a year", [m(gas)]),
        ("the provincial gas tax, {} million, which", [m(gas)]),
        ("**Investments.** {} million a year in 2025 and 2026", [m(invest)]),
        ("show {} to {} billion more revenue than expenses", [b(min(left_out)), "$" + b(max(left_out))[1:]]),
        ("so we assume {}% inflation over 2025", [f"{(growth() - 1) * 100:.0f}"]),
        ("{} million of the {} million of expenses in 2026", [m(add(2026, lambda r: on("Expenses")(r) and kind("To capital", "Contributions to reserves")(r))), m(add(2026, on("Expenses")))]),
        ("{} million of the {} million of revenue in 2026", [m(-add(2026, lambda r: on("Revenues")(r) and kind("Contributions from reserves")(r))), m(-add(2026, on("Revenues")))]),
        ("from the federal and provincial governments: {} million in 2021", [m(covid[2021])]),
        ("came in; {} million in 2022", [m(covid[2022])]),
        ("end of the year; and {} million in 2023", [m(covid[2023])]),
    ]
    # The next year's book restates each year
    net = {(r["year"], r["label"]): D(r["net_budget"]) for r in read("data/summaries/2019-2026.net-budgets.csv") if r["net_budget"]}
    change = lambda p, base: (net["2026", p] / base - 1)
    t, p = "Transportation Services", "Toronto Police Service"
    up, down = change(t, net["2025", t]), change(t, RESTATED_2025[t])
    if not up > 0 > down:
        raise SystemExit("check_about.py: Transportation Services' changes aren't one up and one down")
    out += [
        ("the net budget for 2026 is {}% more than the one approved for 2025, but {}% less than", [pc(up), pc(-down)]),
        ("it is {}% more, or {}% more", [pc(change(p, net["2025", p])), pc(change(p, RESTATED_2025[p]))]),
    ]
    # Staffing
    staff = [r for r in read("output/staffing.csv")]
    share = {}
    for y in YEARS:
        mine = [r for r in staff if r["year"] == str(y) and r["in_group_totals"] == "yes"]
        if not mine:
            raise SystemExit(f"check_about.py: output/staffing.csv has no rows for {y}")
        share[y] = pc(sum(D(r["support"]) for r in mine) / sum(D(r["pay"]) for r in mine))
    out.append(("programs with a measure: {}% in 2019, {}% in 2020, {}% in 2021, {}% in 2022, {}% in 2023, {}% in 2024, {}% in 2025 and {}% in 2026",
                [share[y] for y in YEARS]))
    neither, programs = defaultdict(D), set()
    for r in staff:
        y = int(r["year"])
        if y == 2026 or r["measure"] != "yes":
            continue
        direct = direct_costs(y)[r["program"].strip()]
        gap = D(r["pay"]) + D(r["support"]) - direct
        if abs(gap) >= 1:
            neither[y] += gap
            programs.add(r["code"])
            if y == 2019 and r["program"].strip() == "Engineering & Construction Services":
                out.append(("Construction Services in 2019: {} million, when its support is {} million", [m(gap), m(D(r["support"]))]))
    words = {5: "five", 6: "six", 7: "seven"}.get(len(programs), str(len(programs)))
    out.append((f"Before 2026, {words} programs also get back {{}} to {{}} million a year", [m(min(neither.values())), m(max(neither.values()))]))
    # Toronto Water
    water = lambda r: r["program"].strip() == "Toronto Water"
    city = {y: add(y, lambda r: water(r) and on("Expenses")(r)) for y in (2021, 2022)}
    ours = {y: add(y, lambda r: water(r) and r["adj_type"] == "expense") for y in (2021, 2022)}
    # Labels that don't say what the money is
    item = lambda *names: lambda r: r["commitment_item"].strip() in names
    vague = -add(2026, lambda r: r["adj_type"] == "revenue" and item("Sundry Revenue", "Contrib - Other", "Cont-Others")(r))
    services = add(2022, lambda r: item("Other Services")(r) and r["adj_type"] == "expense" and D(r["amount"]) > 90000000)
    refugees = -add(2024, lambda r: r["program"].strip() == "Non-Program Revenues" and item("Other Recoveries")(r) and r["group"] == "Federal support")
    rule = lambda *ids: lambda r: r["rule_id"] in ids
    like_costs = {y: add(y, rule("C02")) for y in (2019, 2026)}
    levies = add(2026, rule("C36"))
    social = -add(2020, rule("C38"))
    outside = -add(2026, rule("C17", "C19"))
    shelter = -add(2026, lambda r: r["program"].strip() == "Toronto Shelter and Support Services" and kind("Contributions from reserves")(r))
    interest = add(2026, lambda r: r["adj_type"] == "expense" and r["adj_category"] == "Debt interest")
    debt = interest + add(2026, kind("Debt principal"))
    out += [
        ("files give it {} million of expenses in 2021 and {} million in 2022", [m(city[2021]), m(city[2022])]),
        ("The 2021 figure includes {} million for capital projects", [m(add(2021, lambda r: water(r) and on("Expenses")(r) and kind("To capital")(r)))]),
        ("By our count its expenses were {} million and {} million", [m(ours[2021]), m(ours[2022])]),
        ("In 2026, {} million of revenue is labelled only", [m(vague)]),
        ("No document we found explains {} million", [m(services)]),
        ("that year's surplus is {} million, not {} million", [m(surplus[2022] + services), m(surplus[2022])]),
        ("And {} million in 2024 is labelled \"Other Recoveries\"", [m(refugees)]),
        ("One row in 2020, {} million for social housing", [m(social)]),
        ("isn't an expense: {} million of the {} million surplus in 2026", [m(levies), m(surplus[2026])]),
        ("{}% interest in 2026", [pc(interest / debt, 0)]),
        ("If it does again, the 2026 surplus is {} million lower", [m(debt * D("0.03"))]),
        ("sick leave: {} million in 2019 and {} million in 2026", [m(like_costs[2019]), m(like_costs[2026])]),
        ("lower the 2026 surplus from {} million to {} million", [m(surplus[2026]), m(surplus[2026] - like_costs[2026])]),
        ("the 2026 surplus would be {} million, not {} million", [m(surplus[2026] + outside), m(surplus[2026])]),
        ("where the {} million that Toronto Shelter and Support Services draws", [m(shelter)]),
    ]
    # Services that moved between programs, under By functions
    names = defaultdict(set)
    for r in read("mappings/codes.services.csv"):
        names[r["code"]].add(r["published_name"].strip())
    spent = lambda y, code, program=None: add(y, lambda r: r["adj_type"] == "expense" and r["service"].strip() in names[code]
                                              and (program is None or r["program"].strip() == program))
    out += [
        ("to Public commons ({} million in 2019, {} million in 2020)", [m(spent(2019, "S042")), m(spent(2020, "S042"))]),
        ("to Corporate management ({} million and {} million in 2019)", [m(spent(2019, "S075")), m(spent(2019, "S172"))]),
        ("to Internal services ({} million in 2026)", [m(spent(2026, "S053"))]),
    ]
    return out


@cache
def direct_costs(y):
    sums = defaultdict(D)
    for r in rows(y):
        if r["group"] == "Direct service costs":
            sums[r["program"].strip()] += D(r["amount"])
    return sums


def interest_share(y):
    """The share of the year's debt charges that is interest, as we split them."""
    interest = add(y, lambda r: r["adj_type"] == "expense" and r["adj_category"] == "Debt interest")
    return interest / (interest + add(y, lambda r: r["adj_type"] == "transfer" and r["adj_category"] == "Debt principal"))


def printed():
    """Look for the words of DOCUMENTS and RESTATED_2025 on their PDF pages. (found, files that aren't here, problems)"""
    import pypdfium2
    wanted = [w for _, words, _ in DOCUMENTS for w in words] + [(f"{p} {v:,}", BOOK_2026, 262) for p, v in RESTATED_2025.items()]
    found, absent, problems = 0, set(), []
    for words, file, page in wanted:
        if not (repo / file).exists():
            absent.add(file)
            continue
        pdf = pypdfium2.PdfDocument(repo / file)
        if words in " ".join(pdf[page - 1].get_textpage().get_text_range().split()):
            found += 1
        else:
            problems.append(f"\"{words}\" isn't on PDF p. {page} of {file}")
        pdf.close()
    if len(absent) < len({file for _, file, _ in wanted}):  # some are here, so a missing one has a wrong name
        problems += [f"{file} isn't there, but other PDFs are: is its name right?" for file in sorted(absent)]
    return found, absent, problems


def growth():
    """The inflation assumed for 2026, as export_dashboard.py has it."""
    found = re.findall(r'^GROWTH_2026 = D\("([\d.]+)"\)', (repo / "scripts/export_dashboard.py").read_text(), re.M)
    if len(found) != 1:
        raise SystemExit("check_about.py: export_dashboard.py has no single GROWTH_2026")
    return D(found[0])


def check():
    text = ABOUT.read_text()
    plain = re.sub(r"\]\([^)]*\)", lambda x: " " * len(x.group()), text)   # links' addresses hold no figures of ours
    problems, covered = [], set()
    def cover(phrase, why):
        at = [x.start() for x in re.finditer(re.escape(phrase), text)]
        if len(at) != 1:
            problems.append(f"{why}: \"{phrase}\" is there {len(at)} times, not once")
        for i in at:
            covered.update(range(i, i + len(phrase)))
    found = calculated()
    for phrase, figures in found:
        cover(phrase.format(*figures), "calculated")
    for phrase, words, work_out in DOCUMENTS:
        numbers = [D(n.replace(",", "")) for w, _, _ in words for n in re.findall(r"\d[\d,]*(?:\.\d+)?", w)]
        cover(phrase.format(*work_out(numbers)), "from " + ", ".join(dict.fromkeys(f"{Path(f).name} p. {p}" for _, f, p in words)))
    on_page, absent, not_there = printed()
    problems += not_there
    # The 32 of 88 program names, which have no dollar or percent sign
    names = defaultdict(set)
    for y in YEARS:
        for r in read(f"working/{y}.operating-budget.csv"):
            if r["program"].strip() not in ("", "0"):
                names[r["program"].strip()].add(y)
    cover(f"Only {sum(len(v) == 8 for v in names.values())} of the {len(names)} program names appear in all eight years", "calculated")
    all_figures = list(FIGURE.finditer(plain))
    for f in all_figures:
        if f.start() not in covered:
            problems.append(f"in neither list: \"…{text[max(0, f.start() - 50):f.end() + 25]}…\"".replace("\n", " "))
    assumed = f"we assume {(growth() - 1) * 100:.0f}% inflation over 2025"
    if SUPPORT.read_text().count(assumed) != 1:
        problems.append(f"support.ts doesn't say once that \"{assumed}\"")
    if problems:
        raise SystemExit("The dashboard's About doesn't match the data (scripts/check_about.py):\n  " + "\n  ".join(problems))
    print(f"About: its {len(all_figures)} amounts and percentages are right: {sum(len(f) for _, f in found)} calculated, the rest from documents")
    print(f"About: the words behind the documents' figures were found on their PDF pages: {on_page}"
          + (f". Not looked for, because the PDFs aren't here: {', '.join(sorted(Path(f).name for f in absent))}" if absent else ""))


if __name__ == "__main__":
    sys.exit(check())
