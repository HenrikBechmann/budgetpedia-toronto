"""Draw the front page's inflation-adjusted chart, and write its figures.

Usage (from the project root): .venv/bin/python scripts/export_chart.py

Reads output/ and data/summaries/toronto.price-index.csv. Writes
web/public/budget-inflation-adjusted.csv, and replaces the part of
web/public/index.html between the two chart markers. The words next to the
chart are below, and Henrik approves them. It doesn't deploy the page.

The 2026 price index isn't published yet, so GROWTH_2026 stands in for it.
Once it is out, the script stops until that estimate is taken out here and in
the note on inflation.
"""
import csv
import re
from decimal import Decimal as D
from pathlib import Path

import altair as alt
import vl_convert as vlc

from export_dashboard import YEARS

repo = Path(__file__).resolve().parent.parent
PAGE = repo / "web/public/index.html"
FIGURES = repo / "web/public/budget-inflation-adjusted.csv"
START, END = "  <!-- chart: written by scripts/export_chart.py -->\n", "  <!-- end of chart -->\n"
GROWTH_2026 = D("1.02")

read = lambda p: csv.DictReader(open(repo / p, encoding="utf-8-sig"))
idx = {int(r["year"]): D(r["index_2002_100"]) for r in read("data/summaries/toronto.price-index.csv")}
if 2026 in idx:
    raise SystemExit("The 2026 price index is published: take out the estimate, here and in the note")
idx[2026] = idx[2025] * GROWTH_2026
rows = []
for y in YEARS:
    rev = exp = j = D(0)
    for r in read(f"output/{y}.normalized-budget.csv"):
        a = D(r["amount"])
        if r["row_kind"] == "published":
            if r["expense_revenue"] == "Revenues": rev -= a
            elif r["expense_revenue"] == "Expenses": exp += a
            else: assert a == 0, r
        elif r["entry_id"] in ("J01", "J02", "J03") and y >= 2022: j += a
    st = {(r["section"], r["item"], r["group"]): D(r["amount"]) for r in read(f"output/{y}.statement.csv")}
    nrev, sur = -st["Operating", "Revenues", ""], -st["Operating", "Operating surplus", ""]
    # The City's revenues must equal its expenses, plus the money that Toronto Water,
    # Solid Waste and the Parking Authority put aside (J01 to J03, from 2022)
    if abs(rev - exp - j) > 1:
        raise SystemExit(f"{y}: the City's budget doesn't balance, by {rev - exp - j}")
    f = idx[2026] / idx[y]
    rows.append(dict(year=y, city_budget=rev, normalized_revenues=nrev, normalized_operating_surplus=sur,
        price_index=idx[y], city_budget_2026_dollars=rev*f, normalized_revenues_2026_dollars=nrev*f, normalized_operating_surplus_2026_dollars=sur*f))
with open(FIGURES, "w", newline="") as fh:
    w = csv.DictWriter(fh, rows[0]); w.writeheader()
    for r in rows: w.writerow({k: (v if k == "year" else f"{v:.3f}" if k == "price_index" else f"{v:.2f}") for k, v in r.items()})
S = [("city_budget", "City’s budget", "#257de0"), ("normalized_revenues", "Normalized revenues", "#f47230"), ("normalized_operating_surplus", "Normalized operating surplus", "#00b894")]
data = [dict(year=r["year"], series=n, b=float(r[k + "_2026_dollars"]) / 1e9) for r in rows for k, n, _ in S]
def chart(w, h, fs, years):
    names = [n for _, n, _ in S]
    col = alt.Color("series:N", scale=alt.Scale(domain=names, range=[c for *_, c in S]), legend=None)
    base = alt.Chart(alt.Data(values=data)).encode(
        x=alt.X("year:Q", scale=alt.Scale(domain=[2019, 2026], nice=False), axis=alt.Axis(values=years, format="d", title=None, grid=False, tickSize=0, labelPadding=10, domainColor="#d5dce2")),
        y=alt.Y("b:Q", scale=alt.Scale(domain=[0, 20]), axis=alt.Axis(values=[0, 5, 10, 15, 20], labelExpr="datum.value ? '$' + datum.value + 'B' : '$0'", title=None, domain=False, ticks=False, gridColor="#e6eaee", labelPadding=8)))
    ends = base.transform_filter("datum.year == 2019 || datum.year == 2026")
    L = [base.mark_line(strokeWidth=2, strokeJoin="round", strokeCap="round", clip=False).encode(color=col),
         ends.mark_circle(size=70, opacity=1, stroke="#fff", strokeWidth=2).encode(color=col)]
    t = "'$' + format(datum.b, '.1f') + 'B'"
    L.append(base.transform_filter("datum.year == 2019").transform_calculate(t=t).mark_text(align="left", dy=-fs*.95, fontSize=fs, fontWeight=600, color="#1c2733").encode(text="t:N"))
    L.append(base.transform_filter("datum.year == 2026").transform_calculate(t=t).mark_text(align="left", dx=9, fontSize=fs, fontWeight=600, color="#1c2733").encode(text="t:N"))
    # names: the City's above its line, the other two below theirs
    name = lambda test, dy: base.transform_filter(f"datum.year == 2022 && {test}").mark_text(align="center", dy=dy, fontSize=fs, color="#1c2733").encode(text="series:N")
    L += [name("datum.series == 'City’s budget'", -fs*1.7), name("datum.series != 'City’s budget'", fs*1.3)]
    return alt.layer(*L).properties(width=w, height=h, padding=dict(left=4, right=6, top=6, bottom=4)).configure(font="system-ui, -apple-system, Segoe UI, Roboto, sans-serif", background="#ffffff", view=alt.ViewConfig(stroke=None), axis=alt.AxisConfig(labelFontSize=fs - 1, labelColor="#55636f"))
SVG = {name: vlc.vegalite_to_svg(c.to_json()) for name, c in (
    ("wide", chart(620, 330, 14, list(YEARS))), ("narrow", chart(265, 320, 13, [2019, 2021, 2023, 2026])))}

# The amounts in the words next to the chart, worked out from output/ so that they can't go out of date
def total(y, test):
    return sum((D(r["amount"]) for r in read(f"output/{y}.normalized-budget.csv") if test(r)), D(0))
published = lambda r: r["row_kind"] == "published"
left_out = [-total(y, published) / 10**9 for y in range(2022, 2027)]
levies = {y: total(y, lambda r: r["rule_id"] == "C36") / 10**6 for y in YEARS}
# In 2026 the City takes the money from the capital budget off its expenses, in the items that start with Contra-Cap
recovered = -total(2026, lambda r: published(r) and r["commitment_item"].startswith("Contra-Cap")) / 10**6
invested = {y: total(y, lambda r: r["adj_type"] == "transfer" and r["adj_category"] == "Investments") / 10**6 for y in YEARS}
if any(invested[y] for y in range(2019, 2025)) or invested[2025] != invested[2026]:
    raise SystemExit(f"The words say that the investment starts in 2025 and is the same each year: {invested}")
if not all(a < b for a, b in zip(levies.values(), list(levies.values())[1:])):
    raise SystemExit(f"The words say that the special levies rise: {levies}")
city = {r["year"]: r["city_budget_2026_dollars"] / 10**6 for r in rows}
if abs(city[2026] + recovered - city[2025]) > city[2025] / 100:
    raise SystemExit(f"The words say that the City's line would be flat from 2025 to 2026: {city[2025]:.1f}, {city[2026] + recovered:.1f}")

rows = list(csv.DictReader(open(FIGURES)))
def svg(n):
    s = SVG[n]
    s = re.sub(r'(<svg[^>]*?) width="\d+" height="\d+"', r'\1', s, count=1)
    return s.replace('class="marks"', f'class="{n}" aria-hidden="true"', 1)
b = lambda r, k: f"{float(r[k + '_2026_dollars'])/1e9:.2f}"
K = ("city_budget", "normalized_revenues", "normalized_operating_surplus")
trs = "\n".join(f'        <tr><th scope="row">{r["year"]}</th>' + "".join(f"<td>{b(r,k)}</td>" for k in K) + "</tr>" for r in rows)
f, l = rows[0], rows[-1]
alt = "Line chart in billions of 2026 dollars, 2019 to 2026. " + " ".join(f"{n} goes from ${float(f[k+'_2026_dollars'])/1e9:.1f} billion to ${float(l[k+'_2026_dollars'])/1e9:.1f} billion." for k, n in zip(K, ("The City's budget", "Normalized revenues", "The normalized operating surplus")))
sec = f'''  <h2>Toronto's operating budget, 2019 to 2026 (inflation adjusted)</h2>
  <p class="sub">Billions of 2026 dollars. These are approved budgets, not what was actually spent.</p>
  <div class="chart" role="img" aria-label="{alt}">
{svg("wide")}
{svg("narrow")}
  </div>
  <ul class="notes">
    <li><strong>City's budget:</strong> the total of the City's detailed budget, including money moved between the City's own accounts. In 2022 to 2026 the City's files list ${min(left_out):.1f} to ${max(left_out):.1f} billion more revenue than expenses. We use the revenue total, which is what the budget comes to when it balances.</li>
    <li><strong>Normalized revenues:</strong> our version. It counts only money that comes in from outside the City.</li>
    <li><strong>Normalized operating surplus:</strong> those revenues less the expenses paid to people and organizations outside the City. It pays for capital costs, debt principal and, from 2025, an investment of ${invested[2026]:.0f} million a year. Those come to more than the surplus, and money from reserves makes up the difference.</li>
    <li><strong>Special levies:</strong> the City's budget here is higher than the total in its budget books, by ${levies[2019]:.0f} million in 2019, rising to ${levies[2026]:.0f} million in 2026 (before inflation). Nearly all of the difference is the special levies, such as the City Building Fund and the Scarborough subway. These are property taxes set aside for capital costs. The City's detailed budget includes them, but the City's budget books' totals leave them out. The normalized revenues and surplus include them too.</li>
    <li><strong>The City's dip in 2026 comes from a change in how it lists some money.</strong> Until 2025 it listed money recovered from the capital budget as revenue. In 2026 it subtracts that money, ${recovered:.1f} million, from expenses instead (which is good, because it isn't new revenue). Without the change, the City's line would be flat from 2025 to 2026. The normalized lines treat this money the same way in every year.</li>
    <li><strong>Inflation:</strong> Statistics Canada's price index for the Toronto area. The 2026 index isn't out yet, so we assumed {(GROWTH_2026 - 1) * 100:.0f}% inflation for 2026.</li>
  </ul>
  <details><summary>The figures as a table</summary>
  <table class="fig">
    <thead><tr><th scope="col">Year</th><th scope="col">City's budget</th><th scope="col">Normalized revenues</th><th scope="col">Normalized operating surplus</th></tr></thead>
    <tbody>
{trs}
    </tbody>
  </table>
  </details>
  <p class="after"><a href="budget-inflation-adjusted.csv" download>Download the figures (.csv)</a>, before and after inflation.</p>

'''
h = PAGE.read_text()
if h.count(START) != 1 or h.count(END) != 1:
    raise SystemExit("index.html needs one pair of chart markers")
PAGE.write_text(h[:h.index(START) + len(START)] + sec + h[h.index(END):])
print(f"Wrote {FIGURES.relative_to(repo)} and the chart in {PAGE.relative_to(repo)}")
