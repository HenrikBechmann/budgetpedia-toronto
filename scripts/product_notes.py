"""The words on the formatted spreadsheets, for export_products.py. One block per year.

Amounts are never typed into a note. A note says {name}, and FIGURES (shared) or the year's
"figures" says how to work that amount out from output/. An amount that isn't in output/ is
listed as "typed", with its source and PDF page. export_products.py stops if:

- any text here, for any year, contains a typed amount, percentage or number of rows
  (check_words() has the patterns. They can't catch a plain number such as "300 jobs", a number
  of rows written as a word, or one that looks like a year, such as "2024 rows")
- a typed figure's source has no PDF page
- a "less" figure, which is rows less a typed figure, isn't more than zero
- a figure or an open item matches no rows, or one of the values in its filter matches none
- a note is for a revenue or expense line that isn't on the year's statement
- a note names a row that isn't in the year's "named_rows", or whose label has changed
- a typed figure that has a check no longer agrees with output/
- a change rule, added entry or grouping rule of that year has no words for the Rules sheet, or
  there are words for one that the year doesn't have
- the transfer lines, the bridge's steps or the lines for added rows don't match the year's rows
- the charges between City divisions don't cancel, and the year doesn't explain them

A filter is a dict of columns and the value, or tuple of values, that each must have.
"rule" is the change rule or added entry, as on the Rows sheet. "city_side" is the City's own
Expenses or Revenues, before our changes. Labels are spelled as in the year's own file, and many
of them changed in 2024.

A year can have a revenue line that the others don't. "extra_revenue" gives its name, the line it
comes after, and its note. "surplus_without" adds a line under the operating surplus that leaves
out one line of revenue.

The Rules sheet explains every code in the Rows sheet's Change rule and Group rule columns.
CHANGE_RULES has a meaning and a reason for each change rule and added entry. RULE_NAMES has the
meanings of the grouping rules, and GROUP_REASONS has their reasons. A year's "change_rules",
"rule_names" and "group_reasons" add the codes that only some years have, and replace the words
that aren't true of that year. The reasons are short versions of the ones in mappings/. Where the
mapping calls something an estimate, a judgement or an inference, say so here too.

A year's "transfers" replaces the wording of the transfer lines it names, where the shared wording
isn't true of that year. "extra_transfers" adds lines that only that year has, like "extra_revenue".

Three more, for a year whose rules differ from the shared ones:

- "leave_out" is a set of shared codes that the year doesn't have, such as J01. Their words, their
  steps on the bridge and their line for added rows are left out. A step has to be left out whole.
  Leaving out a code that the year does have stops the script, because its rows then have no words.
- "step_words" replaces the reasons of the shared steps it names.
- "internal_charges" gives the charges between City divisions a line of their own on the statement,
  with this note. A year needs it if they don't cancel, and can't have it if they do.

List a revision as published before you edit its year for the next one.

To add a year, copy a block, then check every sentence against that year's page in docs/.
"""

TTC = ("Toronto Transit Commission - Conventional", "Toronto Transit Commission - Wheel Trans")
OTHER_EXPENSES = {"item": "Other Expenses", "type": "expense"}
HOTELS = {"item": ("Motel/Hotel Rent Chg", "Welfar Per Diem Cost"), "type": "expense"}
HOTELS_2023 = {"item": ("Motel/Hotel Rental Charges", "Welfare Per Diem Costs"), "type": "expense"}
PROPERTY_TAX_PAID = {"group_rule": "E10"}, {"item": "Realty Taxes", "type": "expense"}
WATER_WASTE_2021 = {"row": ("15428", "10932"), "item": "Cont To Res Fnds"}
CORPORATE_PAY_2021 = {"row": ("4913", "4914", "4915"), "item": ("Full Time Reg Py Sap", "Sick Pay", "Benefits To Be Dist")}
EVEN_BOTH = "If another City program paid some of it, revenues and expenses would fall equally."

# ---------------------------------------------------------------------------- every year

FIGURES = {
    "gas_tax": ("millions", {"group_rule": "R08"}, -1),
    "child_care": ("millions", {"group_rule": "R09", "program": "Children's Services"}, -1),
    "hotels": ("millions", HOTELS, 1),
    "other_expenses": ("millions", OTHER_EXPENSES, 1),
    "other_expenses_ttc": ("millions", {**OTHER_EXPENSES, "program": TTC}, 1),
    "other_expenses_police": ("millions", {**OTHER_EXPENSES, "program": "Toronto Police Service"}, 1),
    "interest_share": ("percent", {"item": "(added) Debt Interest"}, {"item": ("(added) Debt Interest", "(added) Debt Principal")}),
    "principal_share": ("percent", {"item": "(added) Debt Principal"}, {"item": ("(added) Debt Interest", "(added) Debt Principal")}),
    "levies": ("millions", {"program": "Non-Program Taxation Tax Levy", "line": "Contributions to reserves"}, 1),
    "divisions": ("millions", {"category": "Inter-Divisional Recoveries", "line": "Internal charges"}, -1),
    "dev_charges": ("millions", {"rule": "C17"}, -1),
    "planning_act": ("millions", {"rule": "C19"}, -1),
}
VACANCY = {"vacancy_rows": ("rows", {"item": "Vacancy Adjustments"})}

# The two principles on the pages in docs/, under "The idea behind it"
PRINCIPLES = [
    "First principle: money moved inside the City is neither revenue nor an expense. Money that comes in from outside is revenue. "
    "Money that goes out to pay for something is an expense. Money that moves from one City account to another is neither, so we list it separately, as an internal transfer. "
    "Repaying debt principal does send money out, but it lowers what the City owes, so it isn't an expense. Interest is.",
    "Second principle: recoveries and discounts reduce the cost or revenue they belong to. We call these offsets. "
    "The test: we offset an amount only if it recovers part of that expense, or is a cost of raising that revenue. "
    "Rebates, refunds and taxes that won't be collected also lower revenue. Other money from outside stays in revenue, even if it helps pay for a particular cost. "
    "In a few cases the City's files don't show what an amount recovers. An offset lowers revenues and expenses by the same amount, so it never changes the surplus.",
]

REVENUE = [
    ("Property tax", "The property tax levy and supplementary taxes, less tax that isn't expected to be collected."),
    ("Provincial support", "Provincial subsidies, plus {gas_tax} of gas tax that the City shows as a reserve draw."),
    ("Federal support", "Federal subsidies. {child_care} is for child care."),
    ("User fees and licences", "Transit fares, waste fees after rebates, licences, permits and other fees."),
    ("Sale of water", "Water and wastewater charges."),
    ("Land transfer tax", "The City's own tax on property sales."),
    ("All other revenue", "Investment income, fines, hotel and vacant home taxes, payments in lieu of tax, development charges, Planning Act money and smaller items."),
]
EXPENSE = [
    ("Direct service costs", "Salaries, benefits, materials and equipment, plus insurance, rentals, phones, training, travel and the property tax the City pays."),
    ("Outsourcing", "Services bought from others. Child care is the largest part. Includes {hotels} of hotel rent and per diems for people who need housing, and {other_expenses} that the City labels only \"Other Expenses\"."),
    ("Grants and transfers", "Payments to people and organizations, including social assistance and housing."),
    ("Debt interest", "An estimate: {interest_share} of the City's row labelled 'Debt Charges'."),
    ("Offsets", "Costs recovered from others, supplier discounts and similar items. They reduce expenses."),
]
TRANSFERS = [  # the first two must stay first, because the statement shows their subtotal
    ("Contributions to reserves", "Money set aside. Includes {levies} from special property tax levies for transit and housing."),
    ("Contributions from reserves", "Money drawn from reserves for this budget. Leaves out gas tax, development charges and Planning Act money, which count as revenue."),
    ("To capital", "Operating money used for capital projects, including the Water and Waste surpluses."),
    ("Debt principal", "Repayment of borrowing. An estimate: {principal_share} of the City's row labelled 'Debt Charges'."),
    ("Parking Authority dividend", "Paid by the Parking Authority and received by the City, so it comes to zero."),
]

DIVISIONS = "Charges between City divisions aren't shown. The charges ({divisions}) and the matching recoveries come to zero."

# Plain names for the approved rules, in the order shown on the bridge
STEPS = [
    ("Add the surpluses of Water, Waste and Parking", ["J01", "J02", "J03"],
     "The City's file leaves out where these surpluses go: capital projects and, for Parking, partly a dividend to the City."),
    ("Debt principal", ["J04"], "Repaying a loan isn't a cost. The {principal_share} share is an estimate."),
    ("Money put into reserves", ["C02", "C03", "C04"], "The City is setting its own money aside."),
    ("Money taken from reserves", ["C01"], "The City is using its own savings. It isn't new revenue."),
    ("Provincial gas tax", ["J05"], "Provincial money that only passes through a reserve fund, so it counts as revenue."),
    ("Contributions to capital already in the file", ["C05"], "Money moved to the City's own capital budget."),
    ("Parking Authority dividend", ["C12"], "Paid by one part of the City to another."),
    ("Charges between City divisions", ["C06"], "One division pays another. Counting both sides would count the cost twice."),
    ("Recoveries and supplier discounts", ["C07", "C08", "C09"], "Shown as a reduction in cost, not as revenue."),
    ("Toronto Water's payment to the conservation authority", ["C18"], "The file lists it twice. It is now counted once."),
    ("Rebates, refunds and uncollected tax", ["C10", "C11", "C13"], "Shown as a reduction in revenue, not as a cost."),
]

# The entries that we added, as the sheet By City category groups them
ADDED = [
    ("Surpluses of Water, Waste and Parking", ["J01", "J02", "J03"]),
    ("Debt charges split into interest and principal", ["J04"]),
    ("Provincial gas tax taken from a reserve draw", ["J05"]),
]

# Rules that move nothing between revenues, expenses and transfers, so they aren't steps on the bridge
NOT_STEPS = {"C17", "C19", "D01", "D02"}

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

# The Rules sheet. Each change rule and added entry: what it means, and why
CHANGE_RULES = {
    "C01": ("Money taken from reserves",
            "The City is using its own savings, so it isn't outside revenue. Some reserve draws hold money from outside the City. They have codes of their own: C17, C19 and J05."),
    "C02": ("Money put into reserves for running costs: insurance, vehicles and sick leave",
            "It stays inside the City, so it's a transfer, not an expense. It works much like a running cost, so it has its own code."),
    "C03": ("Money put into reserve funds by Capital & Corporate Financing",
            "It stays inside the City, so it's a transfer. The budget book counts it as operating money for capital projects (\"Capital from Current\")."),
    "C04": ("All other money put into reserves",
            "The City is setting its own money aside, so it's a transfer, not an expense. Includes the special property tax levies for transit and housing."),
    "C05": ("Money moved to the City's capital budget",
            "It goes from one City budget to another, so it's a transfer, not an expense."),
    "C06": ("Charges between City divisions, on the side that receives the money",
            "The division that pays already counts the cost. Counting both sides would count it twice, so this side lowers expenses."),
    "C07": ("Rows labelled \"Other Recoveries\"",
            "The City's label calls them recoveries, so they lower expenses. The file doesn't say who pays."),
    "C08": ("Other recoveries, such as for accidents, utility repairs and overpaid social assistance",
            "The City's labels call them recoveries, so they lower the cost that they relate to."),
    "C09": ("Discounts from suppliers",
            "A discount lowers the cost of a purchase. It isn't income."),
    "C10": ("Rebates of waste fees",
            "A rebate gives back part of a fee, so it lowers fee revenue. The City lists it among its corporate expenses, not in the waste program, so that program's fees look higher than they are."),
    "C11": ("Refunds of fees",
            "A refund lowers fee revenue. It isn't a cost."),
    "C12": ("The Parking Authority's dividend, where the City receives it",
            "The money is already counted once, as parking fees. This row and the matching row where the Authority pays it (part of J03) come to zero."),
    "C13": ("Property tax that isn't expected to be collected",
            "Tax that is billed but never collected isn't income, so it lowers tax revenue instead of counting as a cost."),
    "C14": ("Hotel tax passed on",
            "The City collects this money and passes it on, so it lowers hotel tax revenue. The files don't say who receives it."),
    "C15": ("Costs of collecting taxes and earning investment income",
            "The budget book subtracts these costs from the revenue that they help to raise, and so do we. The City's file doesn't show which cost belongs to which revenue."),
    "C16": ("Fees listed among corporate expenses",
            "The budget book counts this row among corporate expenses, so it lowers them. The files don't say what it is for."),
    "C17": ("Development charges",
            "Developers pay this money, and it only passes through a reserve fund. Counting it as revenue is our judgement: the budget book counts it as a reserve draw."),
    "C18": ("Toronto Water's payment, where the conservation authority receives it",
            "The file lists the money twice: as Toronto Water's cost, and inside the budget of the Toronto and Region Conservation Authority. Taking the authority's revenue off expenses counts it once."),
    "C19": ("Planning Act money from developers",
            "It comes from outside the City and only passes through a reserve fund. Counting it as revenue is our judgement, as with development charges."),
    "D01": ("Every other row that the City lists under revenues",
            "No change. The row stays in revenue, where the City put it."),
    "D02": ("Every other row that the City lists under expenses",
            "No change. The row stays in expenses, where the City put it."),
    "J01": ("Added: where Toronto Water's surplus goes",
            "The City's file shows the surplus, but not where it goes. The budget book shows that it pays for Toronto Water's capital projects."),
    "J02": ("Added: where Solid Waste's surplus goes",
            "The City's file shows the surplus, but not where it goes. The budget book shows that it pays for Solid Waste's capital projects."),
    "J03": ("Added: where the Parking Authority's surplus goes",
            "The City's file leaves this out. Part is paid to the City as a dividend, and the rest is for the Authority's capital projects."),
    "J04": ("Added: debt charges split into interest and principal",
            "An estimate, from the City's row labelled 'Debt Charges'. One added row takes it out, and two put it back as interest ({interest_share}) and principal ({principal_share}), so this entry comes to zero."),
    "J05": ("Added: provincial gas tax taken out of a reserve draw",
            "One added row takes out a City row of reserve draws. Two put it back, as {gas_tax} of provincial revenue and a smaller reserve draw, so this entry comes to zero. That the gas tax is in this row is an inference."),
}
# Each grouping rule: why it's in its group. The meanings are in RULE_NAMES
GROUP_REASONS = {
    "E01": "One division's charge is another's recovery, so the two sides cancel. They have a line of their own, which comes to zero.",
    "E02": "These lower expenses. They are kept apart from the costs because the City's file doesn't link each one to a cost.",
    "E03": "An estimate. It holds the City's row for debt charges, the entry that takes it out (J04) and the interest share.",
    "E04": "The City pays the property assessment corporation for a service. It buys the service, so this isn't a grant.",
    "E05": "This money supports people directly.",
    "E06": "Costs of the City's own staff and premises. Partly a judgement: some rented space is used for programs, not staff.",
    "E07": "The City buys these from others. Partly a judgement: the label for per diems doesn't say who is paid, and {other_expenses} is labelled only \"Other Expenses\".",
    "E08": "What is left in this category is mostly payments to people and organizations.",
    "E09": "The City's own staff, and what supports them.",
    "E10": "A tax on property that the City uses, like realty taxes. Nobody receives a grant.",
    "R01": "The label says \"Tax Levy\", but it isn't the property tax levy. The amount matches the vacant home tax and other taxes in the budget book.",
    "R02": "A large tax that people know by name, so it has its own line.",
    "R03": "Smaller City taxes, put together to keep the statement short.",
    "R04": "It lowers hotel tax revenue, so it goes in the same group (C14).",
    "R05": "The City files these under Taxation, along with water charges and other taxes. This rule picks out only the property tax rows.",
    "R06": "It lowers property tax revenue (C13).",
    "R07": "Paid by the province.",
    "R08": "Provincial money that only passes through a reserve fund (J05).",
    "R09": "Paid by the federal government.",
    "R10": "Water charges have their own line. The City files them under Taxation.",
    "R11": "They lower the fees that they relate to (C10 and C11).",
    "R12": "Paid by the people and businesses that use the service.",
    "R13": "Interest, other investment earnings and dividends. Two inferences: that the dividends in the budget book are in these rows, and that one row is interest on late taxes.",
    "R14": "Paid by people outside the City. Penalties for late property tax are probably under investment income instead (R13). That is an inference.",
    "R15": "Paid by governments on property that is exempt from property tax.",
    "R16": "Money from developers (C17). It has no line of its own because it leaves out the charges that pay for capital projects, so a line could mislead.",
    "R17": "They lower the revenue that they help to raise (C15). The City's file doesn't say which revenue each one belongs to.",
    "R18": "Outside money that fits no other line. Some payers aren't named in the City's file.",
    "R19": "Too small for a line of their own.",
    "R20": "Money from developers (C19), grouped with development charges.",
}
# Words for the Rules sheet that only some years use
BUDGET_BOOK_FEES = ("Fees listed among corporate expenses",
                    "The budget book counts this row among corporate expenses, so it lowers them. The files don't explain it, so this is our judgement.")
CORPORATE_SUNDRY = ("Sundry revenue listed among corporate expenses",
                    "The City lists this row beside its corporate expenses, so it lowers them. The files don't explain it, so this is our judgement.")
CAPITAL_PAYS_BACK = ("Costs charged to capital projects",
                     "The capital budget pays operating programs back for staff and other costs spent on capital projects. Those costs are already listed, so this lowers them. It isn't outside revenue.")
PARKING_INFERENCE = ("Added: where the Parking Authority's surplus goes",
                     "The City's file leaves this out. Part is paid to the City as a dividend. That the rest is for the Authority's capital projects is an inference from the 2024 budget book.")
UNEXPLAINED_RECOVERY = ("Rows labelled \"Other Recoveries\"",
                        "The City's label calls them recoveries, so they lower expenses. The file doesn't say who pays. One large corporate row is unexplained, so using it to lower expenses is our judgement (see Open items).")
PROVINCE_RECOVERIES = ("Other recoveries, such as for accidents, utility repairs and overpaid social assistance",
                       "The City's labels call them recoveries, so they lower the cost that they relate to. Some come from the province, and could be called provincial support instead. That is our judgement.")
COVID_EXPECTED = ("Expected COVID-19 support from the federal and provincial governments",
                  "The budget relied on this money, but it wasn't certain. It stays in revenue, on a line of its own. That is our judgement.")
UNCERTAIN_OFFSETS = ("These lower expenses. They are kept apart from the costs because the City's file doesn't link each one to a cost. "
                     "Some corporate amounts are unexplained, so using them to lower expenses is our judgement (see Open items).")
REPAYS_STAFF = ("The City's file doesn't say which costs this repays. In 2026 the City subtracts nearly all of it from salaries and benefits, so we put it with them. That is our judgement.")
SHELTER_RENTALS = ("The label says only that property is rented. We count it as outsourcing because we think that it is mostly hotel rooms. That is a judgement, based on an inference.")
FINANCIAL_EXPENSES = ("Nobody receives a grant, so it isn't with grants and transfers. We think that it is mostly insurance and claims. That is a judgement, based on an inference.")
PURCHASED = ("What is left in this category is mostly payments to people and organizations. Partly a judgement: one row is labelled as purchased services, so the City may be buying a service.")
GAS_TAX_NAMED = ("Added: provincial gas tax taken out of a reserve draw",
                 "One added row takes out a City row of reserve draws. Two put it back, as {gas_tax} of provincial revenue and a smaller reserve draw, so this entry comes to zero. "
                 "The City's list of corporate reserve draws names the gas tax.")

RESERVES_FOR_COSTS = (
    "Reserves for running costs", ({"rule": "C02"}, 1),
    "Money set aside for insurance, vehicles and sick leave. We count it as a transfer to reserves.",
    "Counted as a cost, expenses would be higher and the surplus lower by this amount.")
DEVELOPMENT_CHARGES = (
    "Development charges", ({"item": "Cont Frm Dev Chg Rf"}, -1),
    "Counted as revenue. Developers pay it, and it only passes through a reserve fund.",
    "Counted as money drawn from reserves, as the City does, the surplus would be lower by this amount.")
HOTEL_RENT = (
    "Hotel rent and per diems for people who need housing", (HOTELS, 1),
    "Counted as outsourcing, because the City buys a service. The per diem label doesn't say who is paid.",
    "Counted as grants and transfers, it would move between expense groups. Total expenses wouldn't change.")
LABELLED_OTHER = (
    "Outsourcing labelled only \"Other Expenses\"", (OTHER_EXPENSES, 1),
    "We count it as outsourcing. The TTC ({other_expenses_ttc}) and the Toronto Police Service ({other_expenses_police}) have the largest amounts.",
    "Some could belong in another expense group. Total expenses wouldn't change.")


# The same changes to the words, in 2026 revision 3 and 2025 revision 2
WORDING_ONLY = [
    "The top of the Statement sheet says which revision the latest review covered.",
    "The note on outsourcing labelled only \"Other Expenses\" names the Toronto Police Service, instead of \"Police\". The amount leaves out the Police Service Board, as before.",
    "The sheet From City to normalized has more space before the change rules.",
    "The sheet From City to normalized states the two principles behind our changes, with the test for lowering a cost or a revenue instead of counting an amount separately.",
    "The Statement sheet names the statement base: City of Toronto budgets.",
    "The notes on debt charges name the City's row by its label, 'Debt Charges'.",
    "The Open items sheet keeps each heading with its rows, and lines up the column headings with their text.",
]


def tax_grants(row, item="TIEGs"):
    return ("Tax grants to developers", ({"row": row, "item": item}, 1),
            "Counted as an expense, because they go to outside parties and the City budgets them as a cost.",
            "Treated as a rebate, revenues and expenses would both be lower by this amount. The surplus wouldn't change.")


YEARS = {
    # ------------------------------------------------------------------------------ 2026
    "2026": {
        "reviewed": "Separate AI reviews checked the figures and our changes against the City's file. The latest one covered revision 2, "
                    "and recalculated the amounts in its notes from the rows. This revision was made later. No separate person has checked it.",
        "figures": {
            **VACANCY,
            "lower_surplus": ("debt_at", 44, 0),
            "share_44": ("typed", "44%", "read by eye from the chart in the budget book, PDF p. 88"),
            "tchc_budget": ("typed", "$672.1M", "budget book, PDF p. 151"),
        },
        "named_rows": {"6070": "Cont From Res Fund", "6071": "Cont From Reserves"},
        "revenue": {},
        "expense": {},
        "steps": [("Corporate costs and fees listed on the opposite side", ["C14", "C15", "C16"],
                   "For example, the costs of collecting a tax now reduce that tax revenue.")],
        "not_steps": set(),
        "steps_footnote": "Development charges ({dev_charges}) and Planning Act money ({planning_act}) aren't steps. "
                          "The City lists them under revenues as reserve draws, and we keep them in revenue.",
        "rule_names": {},
        "change_rules": {},
        "group_reasons": {
            "R13": "Interest, other investment earnings and dividends. That one row is interest on late taxes is an inference.",
        },
        # Title, (filter, sign) or a typed amount, what was assumed, what changes if it's wrong
        "open_items": [
            ("Estimates", None, None, None),
            ("Interest share of debt charges", ({"line": "Debt interest"}, 1),
             "The City's file has one line for debt charges. We count {interest_share} as interest, based on the payment schedule in the City's 2025 financial report (PDF p. 58).",
             "A chart in the budget book suggests about {share_44} (PDF p. 88). The operating surplus would be about {lower_surplus} lower."),
            ("Where the provincial gas tax is", ({"group_rule": "R08"}, -1),
             "No 2026 row names it. We took it from row 6070, a reserve draw. The amount is in the budget book (PDF p. 267).",
             "It could be in row 6071 instead. The totals would be the same."),
            ("Who pays, or what it's for", None, None, None),
            LABELLED_OTHER,
            ("Revenue with no named payer", ({"item": ("Sundry Revenue", "Contrib - Other", "Cont-Others"), "type": "revenue"}, -1),
             "We count it as outside revenue. The labels are only \"Sundry Revenue\", \"Contrib - Other\" or \"Cont-Others\". Includes the next three items.",
             "The surplus would be lower by any part that came from City reserves. " + EVEN_BOTH),
            ("Transportation Services contribution", ({"row": "17663", "item": "Contrib - Other"}, -1),
             "We count it as outside revenue. The budget notes suggest street furniture income, but don't name the payer.",
             "If it came from a City reserve, the surplus would be lower by this amount. If another City program paid it, revenues and expenses would fall equally."),
            ("FIFA World Cup contribution", ({"row": "683", "item": "Contrib - Other"}, -1),
             "We count it as outside revenue. The budget notes don't name a payer.", "As above."),
            ("FIFA World Cup sundry revenue", ({"row": "686", "item": "Sundry Revenue"}, -1),
             "We count it as outside revenue. The label is only \"Sundry Revenue\".", "As above."),
            ("Money drawn from reserves", ({"line": "Contributions from reserves"}, -1),
             "We count it as the City's own savings. The labels say only \"Reserves\" or \"Res Fund\".",
             "Any outside money in it would raise revenues and the surplus."),
            ("Exhibition Place recoveries", ({"row": "3665", "item": "Other Recoveries"}, -1),
             "The City labels it a recovery, so it reduces expenses.",
             "If it is ordinary income, revenues and expenses would both rise by this amount."),
            ("CreateTO's budget", ({"row": "1981", "program": "CreateTO"}, -1),
             "We count it as outside revenue. Some of it is recovered from the City's own capital projects.",
             "The part paid by City programs would come out of both revenues and expenses. The part paid from capital would lower the surplus."),
            ("Transfer to local boards and agencies", ({"row": "6069", "item": "Trns-Local Bds & Agc"}, 1),
             "Almost certainly the City's yearly investment in Toronto Hydro, an outside organization, so it stays an expense. The row doesn't name Hydro.",
             "If it is an investment and not a cost, expenses would be lower and the surplus higher by this amount."),
            ("Savings from unfilled jobs", ({"item": "Vacancy Adjustments"}, -1),
             "The City subtracts these from salaries, in {vacancy_rows} labelled \"Vacancy Adjustments\". We left them that way. That they are expected savings is our reading of the label.",
             "They are part of the budget either way. If the savings don't happen, actual costs would be higher."),
            ("Income credits", ({"row": "12900", "item": "Income Credits"}, -1),
             "One negative row that lowers grants and transfers. The file doesn't explain it. We left it where the City put it.",
             "If it belongs elsewhere, grants and transfers would be higher by this amount."),
            ("Negative pay in the corporate accounts", ({"row": "6029", "item": "Full Time Reg Py Sap"}, -1),
             "One negative row, labelled as regular pay, that lowers direct service costs. Neither the file nor the budget book explains it.",
             "If it belongs elsewhere, direct service costs would be higher by this amount."),
            ("Judgements about the circle around the City", None, None, None),
            ("Staff costs charged to capital projects", ({"item": ("Contra-Cap-S&B", "Contra-Cap-Othr")}, -1),
             "The City already subtracts these from expenses. We left them that way.",
             "Treated as a transfer from capital, expenses would be higher and the surplus lower by this amount."),
            RESERVES_FOR_COSTS,
            DEVELOPMENT_CHARGES,
            ("Planning Act money", ({"item": "Cont Frm Plan Act Rf"}, -1),
             "Counted as revenue, like development charges. It is restricted: the City can't spend it freely.", "As above."),
            HOTEL_RENT,
            tax_grants("6047"),
            # Typed in revision 1, so it is kept, and checked against the rows
            ("Property tax the City may pay itself", (52.9, PROPERTY_TAX_PAID),
             "City programs budget this for property tax and payments in lieu of it. We left it in.",
             "The part that comes back to the City would come out of both revenues and expenses."),
            ("Toronto Community Housing", (342.2, None),
             "The City's file covers only the City's support, not the housing corporation's full {tchc_budget} budget (budget book, PDF p. 151). No row names it.",
             "Including the whole corporation would raise both revenues and expenses."),
        ],
        "typed_note": "Figures in blue were typed in from our notes and the budget book. The others are calculated from the Rows sheet.",
        # What changed in each revision, newest last. The script adds the figures that moved.
        "changes": {
            1: ["The first published version."],
            2: ["This file has a revision number, and this sheet says what changed.",
                "The top of the Statement sheet says that the dollars are nominal, and gives the City's licence notice.",
                "The note on federal support gives the amount for child care, instead of \"about three quarters\"."],
            3: WORDING_ONLY,
        },
    },
    # ------------------------------------------------------------------------------ 2025
    "2025": {
        "reviewed": "Separate AI reviews checked the figures and our changes against the City's file. The latest one covered revision 1, "
                    "and recalculated the amounts in its notes from the rows. This revision was made later. No separate person has checked it.",
        "figures": {
            **VACANCY,
            "capital_costs": ("millions", {"rule": "C20"}, -1),
            "other_recoveries": ("millions", {"row": "7082", "item": "Other Recoveries"}, 1),
            "row_118": ("millions", {"row": "118", "item": "Cont From Res Fund"}, -1),
            "reserve_paid": ("millions", {"row": "20142", "item": "Cont To Res Fnds"}, 1),
            "higher_surplus": ("debt_at", 40, 1),
            "share_40": ("typed", "40%", "2024 financial report, PDF p. 60"),
            "principal_report": ("typed", "$552M", "2025 financial report, PDF p. 12"),
            "repair_fund": ("typed", "$45.6M", "budget book, PDF p. 60"),
            "planning_act_book": ("typed", "$0.2M", "budget book, PDF p. 60"),
            "tchc_budget": ("typed", "$656.3M", "budget book, PDF p. 172"),
        },
        "named_rows": {"118": "Cont From Res Fund", "7068": "Cont From Res Fund", "20142": "Cont To Res Fnds"},
        "revenue": {},
        "expense": {
            "Direct service costs": "Salaries, benefits, materials and equipment, plus insurance, rentals, phones, training, travel and the property tax the City pays. "
                                    "Less {capital_costs} of staff and other costs charged to capital projects.",
        },
        "steps": [("Costs charged to capital projects", ["C20"],
                   "The capital budget pays back staff and other costs spent on capital projects. Shown as a reduction in cost, not as revenue."),
                  ("Corporate costs and revenues listed on the opposite side", ["C14", "C15", "C16", "C22"],
                   "For example, the costs of collecting a tax now reduce that tax revenue.")],
        "not_steps": {"C21"},
        "steps_footnote": "Development charges ({dev_charges}), Planning Act money ({planning_act}) and {other_recoveries} of \"Other Recoveries\" (rule C21) aren't steps. "
                          "The City lists them under revenues, and we keep them there.",
        "rule_names": {
            "E02": "Recoveries, supplier discounts, and fees and sundry revenue listed among corporate expenses",
            "E11": "Less: staff and other costs charged to capital projects",
            "R21": "Less: \"Other Recoveries\" in the corporate accounts, not explained in the file",
        },
        "change_rules": {
            "C16": BUDGET_BOOK_FEES, "C20": CAPITAL_PAYS_BACK, "C22": CORPORATE_SUNDRY,
            "C21": ("A corporate row labelled \"Other Recoveries\" that lowers revenue",
                    "The City lists it under revenues, with the sign of an expense. The files don't say what it is for. We left it where the City put it, which is our judgement."),
        },
        "group_reasons": {
            "E01": "One division's charge is another's recovery, so the two sides cancel, apart from rounding in the City's file. They have a line of their own.",
            "E02": UNCERTAIN_OFFSETS, "E08": PURCHASED, "E11": REPAYS_STAFF,
            "R21": "The files don't say what this row is for (C21). It has its own rule so that the question stays visible.",
        },
        "open_items": [
            ("Estimates", None, None, None),
            ("Interest share of debt charges", ({"line": "Debt interest"}, 1),
             "The City's file has one line for debt charges. We count {interest_share} as interest, because the City's 2025 financial report takes {principal_report} of principal out of the approved budget (PDF p. 12).",
             "The payment schedule in the 2024 financial report suggests {share_40} (PDF p. 60). The operating surplus would be {higher_surplus} higher."),
            ("Where the provincial gas tax is", ({"group_rule": "R08"}, -1),
             "No 2025 row names it. We took it from row 7068, a reserve draw. The amount is in the budget book (PDF p. 107).",
             "If it is in another reserve draw, the totals would be the same."),
            ("Who pays, or what it's for", None, None, None),
            LABELLED_OTHER,
            ("Revenue with no named payer", ({"item": ("Sundry Revenue", "Contrib - Other", "Cont-Others", "Others"), "type": "revenue"}, -1),
             "We count it as outside revenue. The labels are only \"Sundry Revenue\", \"Contrib - Other\", \"Cont-Others\" or \"Others\". Includes the next item.",
             "The surplus would be lower by any part that came from City reserves. " + EVEN_BOTH),
            ("Transportation Services contribution", ({"row": "20173", "item": "Contrib - Other"}, -1),
             "We count it as outside revenue. The same activity puts {reserve_paid} into a reserve (row 20142), so it may be outside money on its way there, perhaps street furniture income. No 2025 document says so.",
             "If it came from a City reserve, the surplus would be lower by this amount. If another City program paid it, revenues and expenses would fall equally."),
            ("Money drawn from reserves", ({"line": "Contributions from reserves"}, -1),
             "We count it as the City's own savings. The labels say only \"Reserves\" or \"Res Fund\". In one draw of {row_118} (row 118), {repair_fund} seems to come from the State of Good Repair fund, which holds mostly City money (budget book, PDF p. 60).",
             "Any outside money in it would raise revenues and the surplus."),
            ("\"Other Recoveries\" in the corporate accounts", ({"row": "7082", "item": "Other Recoveries"}, 1),
             "One row that lowers revenue, where the City lists it. The file doesn't explain it. The budget book's total agrees only if it is subtracted (PDF p. 107).",
             "If it is really a cost, revenues and expenses would both rise by this amount. The surplus wouldn't change."),
            ("Revenue listed among corporate expenses", ({"row": ("7045", "7047"), "item": ("Fees, Svc Charges", "Sundry Revenue")}, -1),
             "Two rows that we use to lower expenses, because the City lists them inside its corporate expenses. The file doesn't say what they are for.",
             "If they are ordinary revenue, revenues and expenses would both rise by this amount."),
            ("Exhibition Place recoveries", ({"row": "3862", "item": "Other Recoveries"}, -1),
             "The City labels it a recovery, so it reduces expenses.",
             "If it is ordinary income, revenues and expenses would both rise by this amount."),
            ("CreateTO's budget", ({"row": "2089", "program": "CreateTO"}, -1),
             "We count it as outside revenue. We can't tell how much of it the City itself pays.",
             "The part paid by City programs would come out of both revenues and expenses."),
            ("Transfer to local boards and agencies", ({"row": "7067", "item": "Trns-Local Bds & Agc"}, 1),
             "Probably the City's yearly investment in Toronto Hydro, an outside organization, so it stays an expense. The row doesn't name Hydro.",
             "If it is an investment and not a cost, expenses would be lower and the surplus higher by this amount."),
            ("Savings from unfilled jobs", ({"item": "Vacancy Adjustments"}, -1),
             "The City subtracts these from salaries, in {vacancy_rows} labelled \"Vacancy Adjustments\". Most are negative, some are zero and a few are positive. We left them that way. That they are expected savings is our reading of the label.",
             "They are part of the budget either way. If the savings don't happen, actual costs would be higher."),
            ("Income credits", ({"row": "14771", "item": "Income Credits"}, -1),
             "One negative row that lowers grants and transfers. The file doesn't explain it. We left it where the City put it.",
             "If it belongs elsewhere, grants and transfers would be higher by this amount."),
            ("Judgements about the circle around the City", None, None, None),
            ("Costs charged to capital projects", ({"rule": "C20"}, -1),
             "The City lists this money from its capital budget as revenue. We use it to lower direct service costs, as the City does in its 2026 file.",
             "Treated as a transfer from capital, expenses would be higher and the surplus lower by this amount. Left as revenue, revenues and expenses would both be higher."),
            RESERVES_FOR_COSTS,
            DEVELOPMENT_CHARGES,
            ("Planning Act money", ({"item": "Cont Frm Plan Act Rf"}, -1),
             "Counted as revenue, like development charges. It is restricted: the City can't spend it freely. The budget book shows only {planning_act_book} leaving these funds (PDF p. 60), and we can't explain the difference.", "As above."),
            HOTEL_RENT,
            tax_grants("7037"),
            ("Property tax the City may pay itself", (PROPERTY_TAX_PAID, 1),
             "City programs budget this for property tax and payments in lieu of it. We left it in.",
             "The part that comes back to the City would come out of both revenues and expenses."),
            ("Toronto Community Housing", (327.5, None),
             "The City's file covers only the City's support, not the housing corporation's full {tchc_budget} budget (budget book, PDF p. 172). No row names it.",
             "Including the whole corporation would raise both revenues and expenses."),
        ],
        "typed_note": "The figure in blue was typed in from the budget book. The others are calculated from the Rows sheet.",
        "changes": {1: ["The first version for this year."], 2: WORDING_ONLY},
    },
    # ------------------------------------------------------------------------------ 2024
    "2024": {
        "reviewed": "Separate AI reviews checked the figures and our changes against the City's file, and then an earlier draft of this spreadsheet. "
                    "A few notes were corrected after that. Those corrections hadn't been reviewed when this file was made. No separate person has checked it.",
        "figures": {
            **VACANCY,
            "capital_costs": ("millions", {"rule": "C20"}, -1),
            "refugees": ("millions", {"row": "5218", "item": "Other Recoveries"}, -1),
            "dividend": ("millions", {"row": "5216", "item": "Contrib - Other"}, -1),
            "shelter_rentals": ("millions", {"group_rule": "E12"}, 1),
            "financial": ("millions", {"group_rule": "E13"}, 1),
            "financial_ttc": ("millions", {"group_rule": "E13", "program": TTC}, 1),
            "corporate_recovery": ("millions", {"row": "5191", "item": "Other Recoveries"}, -1),
            "gas_tax_rest": ("millions", {"row": "5209", "line": "Contributions from reserves"}, -1),
            "reserve_paid": ("millions", {"row": "18149", "item": "Cont To Res Fnds"}, 1),
            "planning_row": ("millions", {"row": "2099", "item": "Cont Frm Plan Act Rf"}, -1),
            "one_point": ("debt_at", 41, 1),
            "principal_report": ("typed", "$522M", "2024 financial report, PDF p. 12"),
            "refugees_book": ("typed", "$250M", "budget book, PDF p. 103"),
            "refugees_rest": ("less", {"row": "5218", "item": "Other Recoveries"}, -1, "refugees_book"),
            "studies": ("typed", "$0.8M", "Appendix 3 to the staff budget report, on corporate reserve draws, PDF p. 1"),
            "tchc_budget": ("typed", "$750M", "budget book, PDF p. 129"),
            "housing_secretariat": ("millions", {"program": "Housing Secretariat", "city_side": "Revenues"}, -1),
        },
        "named_rows": {"5209": "Cont From Res Fund", "5189": "Cont From Res Fund", "18149": "Cont To Res Fnds", "2099": "Cont Frm Plan Act Rf"},
        "revenue": {
            "Federal support": "Federal subsidies, of which {child_care} is for child care, plus {refugees} that we think is federal money for sheltering refugee claimants. "
                               "The City's file doesn't say who pays it.",
            "All other revenue": "Investment income, fines, hotel and vacant home taxes, payments in lieu of tax, development charges, Planning Act money, "
                                 "{dividend} that we think is a dividend from CreateTO, and smaller items.",
        },
        "expense": {
            "Direct service costs": "Salaries, benefits, materials and equipment, plus insurance, rentals, phones, training, travel, {financial} of general financial expenses and the property tax the City pays. "
                                    "Less {capital_costs} of costs charged to capital projects.",
            "Outsourcing": "Services bought from others. Child care is the largest part. Includes {hotels} of hotel rent and per diems and {shelter_rentals} of shelter rentals, for people who need housing, "
                           "and {other_expenses} that the City labels only \"Other Expenses\".",
        },
        "steps": [("Costs charged to capital projects", ["C20"],
                   "The capital budget pays back staff and other costs spent on capital projects. Shown as a reduction in cost, not as revenue."),
                  ("Corporate costs and revenues listed on the opposite side", ["C14", "C15", "C16", "C22"],
                   "For example, the costs of collecting a tax now reduce that tax revenue.")],
        "not_steps": {"C21"},
        "steps_footnote": "Development charges ({dev_charges}), Planning Act money ({planning_act}) and {refugees} of \"Other Recoveries\" (rule C21) aren't steps. "
                          "The City lists them under revenues, and we keep them there.",
        "rule_names": {
            "E02": "Recoveries, supplier discounts, and fees and sundry revenue listed among corporate expenses",
            "E11": "Less: staff and other costs charged to capital projects",
            "E12": "Property rented for emergency shelter, which we think is mostly hotel rooms",
            "E13": "General financial expenses, mostly the TTC's",
            "R21": "Money that we think is federal support for sheltering refugee claimants (the City labels this row \"Other Recoveries\")",
        },
        "change_rules": {
            "C07": UNEXPLAINED_RECOVERY, "C16": BUDGET_BOOK_FEES, "C20": CAPITAL_PAYS_BACK, "C22": CORPORATE_SUNDRY,
            "C21": ("Federal money that the City expected for sheltering refugee claimants, as we read it",
                    "The City labels the row \"Other Recoveries\" and doesn't name the payer. Counting it as outside revenue is our judgement, based on an inference from the budget book and variance reports."),
        },
        "group_reasons": {
            "E02": UNCERTAIN_OFFSETS, "E08": PURCHASED, "E11": REPAYS_STAFF, "E12": SHELTER_RENTALS, "E13": FINANCIAL_EXPENSES,
            "R21": "We think that the federal government pays this (C21). That is a judgement, based on an inference: the City's file doesn't name the payer.",
        },
        "open_items": [
            ("Estimates", None, None, None),
            ("Interest share of debt charges", ({"line": "Debt interest"}, 1),
             "The City's file has one line for debt charges. We count {interest_share} as interest, because the City's 2024 financial report takes {principal_report} of principal out of the approved budget (PDF p. 12).",
             "For each percentage point less interest, the operating surplus would be about {one_point} higher."),
            ("Where the provincial gas tax is", ({"group_rule": "R08"}, -1),
             "No 2024 row names it. We took it from row 5209, a reserve draw. The amount is in the budget book (PDF p. 109). The other {gas_tax_rest} in that row stays a reserve draw.",
             "If it is in another reserve draw, the totals would be the same."),
            ("Who pays, or what it's for", None, None, None),
            ("Federal money for refugee claimants", ({"row": "5218", "item": "Other Recoveries"}, -1),
             "The label is only \"Other Recoveries\", and no document that we found names the row. That it is federal support is our inference: the City expected {refugees_book} of federal money for sheltering refugee claimants (budget book, PDF p. 103). The other {refugees_rest} may come from somewhere else.",
             "As other revenue, it would only move between revenue groups. As a recovery that lowers expenses, revenues and expenses would both be lower by this amount. The surplus wouldn't change."),
            LABELLED_OTHER,
            ("Revenue with no named payer", ({"item": ("Sundry Revenue", "Contrib - Other", "Cont-Others", "Others"), "type": "revenue"}, -1),
             "We count it as outside revenue. The labels are only \"Sundry Revenue\", \"Contrib - Other\", \"Cont-Others\" or \"Others\". Includes the next two items.",
             "The surplus would be lower by any part that came from City reserves. " + EVEN_BOTH),
            ("Transportation Services contribution", ({"row": "18198", "item": "Contrib - Other"}, -1),
             "We count it as outside revenue. The same activity puts {reserve_paid} into a reserve (row 18149), so it may be outside money on its way there, perhaps street furniture income. No document that we found names the row.",
             "If it came from a City reserve, the surplus would be lower by this amount. If another City program paid it, revenues and expenses would fall equally."),
            ("CreateTO dividend", ({"row": "5216", "item": "Contrib - Other"}, -1),
             "We count it as outside revenue, because no row in the City's file pays it. The label is only \"Contrib - Other\". We think it is the one-time dividend in Council's budget decision, which is the same amount (agenda item 2024.MPB15.1, PDF p. 24 of our copy).",
             "The dividend seems to come from Build Toronto, which the City owns. Counted as money moved inside the City, revenues and the surplus would both be lower by this amount."),
            ("Money drawn from reserves", ({"line": "Contributions from reserves"}, -1),
             "We count it as the City's own savings. The labels say only \"Reserves\" or \"Res Fund\". In one draw (row 5189), {studies} is probably development charges (staff's list of corporate reserve draws, PDF p. 1).",
             "Any outside money in it would raise revenues and the surplus."),
            ("Recoveries and revenue listed among corporate expenses", ({"row": ("5191", "5192", "5194"), "item": ("Other Recoveries", "Sundry Revenue", "Fees, Svc Charges")}, -1),
             "Three rows that we use to lower expenses, because the City lists them inside its corporate expenses. The largest, {corporate_recovery}, is labelled \"Other Recoveries\". The file doesn't say what they are for, or what they recover.",
             "If they are ordinary revenue, revenues and expenses would both rise by this amount. The surplus wouldn't change."),
            ("Exhibition Place recoveries", ({"row": "3418", "item": "Other Recoveries"}, -1),
             "The City labels it a recovery, so it reduces expenses.",
             "If it is ordinary income, revenues and expenses would both rise by this amount."),
            ("CreateTO's budget", ({"row": "1890", "program": "CreateTO"}, -1),
             "We count it as outside revenue. We can't tell how much of it the City itself pays.",
             "The part paid by City programs would come out of both revenues and expenses."),
            ("Transfer to local boards and agencies", ({"row": "5161", "item": "Trns-Local Bds & Agc"}, 1),
             "We think it is the one-time money for Toronto Community Housing in Council's budget decision, which is the same amount (agenda item 2024.MPB15.1, PDF p. 23 of our copy). "
             "We treat the housing corporation as an outside organization, because no row in the City's file shows its accounts.",
             "Including the whole corporation would raise both revenues and expenses. It and the Toronto Seniors Housing Corporation have a budget of {tchc_budget} together. The budget book says that this is in the Housing Secretariat's budget (PDF p. 129), but that budget has only {housing_secretariat} of revenue."),
            ("Savings from unfilled jobs", ({"item": "Vacancy Adjustments"}, -1),
             "The City subtracts these from salaries, in {vacancy_rows} labelled \"Vacancy Adjustments\". Nearly all are negative. We left them that way. That they are expected savings is our reading of the label.",
             "They are part of the budget either way. If the savings don't happen, actual costs would be higher."),
            ("Income credits", ({"row": "13447", "item": "Income Credits"}, -1),
             "One negative row that lowers grants and transfers. The file doesn't explain it. We left it where the City put it.",
             "If it is really revenue, revenues and expenses would both rise by this amount."),
            ("Judgements about the groups", None, None, None),
            ("Shelter rentals", ({"group_rule": "E12"}, 1),
             "Counted as outsourcing, because we think it is mostly hotel rooms for people who need shelter. The label says only that property is rented.",
             "Counted as ordinary rent, it would move from outsourcing to direct service costs. Total expenses wouldn't change."),
            HOTEL_RENT,
            ("General financial expenses", ({"group_rule": "E13"}, 1),
             "Counted as direct service costs. The TTC has {financial_ttc} of it. The file doesn't say what it pays for. We think it is mostly insurance and claims.",
             "Counted as grants and transfers, where the City files it, it would move between expense groups. Total expenses wouldn't change."),
            ("Judgements about the circle around the City", None, None, None),
            ("Costs charged to capital projects", ({"rule": "C20"}, -1),
             "The City lists this money from its capital budget as revenue. We use it to lower direct service costs, as the City does in its 2026 file.",
             "Treated as a transfer from capital, expenses would be higher and the surplus lower by this amount. Left as revenue, revenues and expenses would both be higher."),
            RESERVES_FOR_COSTS,
            DEVELOPMENT_CHARGES,
            ("Planning Act money", ({"item": "Cont Frm Plan Act Rf"}, -1),
             "Counted as revenue, like development charges. It is restricted: the City can't spend it freely. One row, {planning_row} (row 2099), may have the wrong label: the City's reserve forecast shows that program drawing on the Land Acquisition fund instead (PDF p. 26).",
             "Counted as money drawn from reserves, the surplus would be lower by this amount."),
            tax_grants("5163"),
            ("Property tax the City may pay itself", (PROPERTY_TAX_PAID, 1),
             "City programs budget this for property tax and payments in lieu of it. We left it in.",
             "The part that comes back to the City would come out of both revenues and expenses."),
        ],
        "typed_note": "All the figures in the second column are calculated from the Rows sheet. Amounts in the text that come from a City document give its page.",
        "changes": {1: ["The first version for this year."]},
    },
    # ------------------------------------------------------------------------------ 2023
    "2023": {
        "reviewed": "A separate AI review checked the figures and our changes against the City's file, before this spreadsheet was made. "
                    "That review didn't cover the notes in this spreadsheet. No separate person has checked either one.",
        "figures": {
            "hotels": ("millions", HOTELS_2023, 1),
            "covid": ("millions", {"rule": "C23"}, -1),
            "covid_received": ("typed", "$109.9M", "Operating Variance Report for the year ended December 31, 2023, PDF p. 2"),
            "revenue_without": ("without", {"type": "revenue"}, {"rule": "C23"}, -1),
            "surplus_without": ("without", {"type": ("revenue", "expense")}, {"rule": "C23"}, -1),
            "capital_costs": ("millions", {"rule": "C20"}, -1),
            "atmospheric": ("millions", {"program": "Toronto Atmospheric Fund", "type": "revenue"}, -1),
            "shelter_rentals": ("millions", {"group_rule": "E12"}, 1),
            "financial": ("millions", {"group_rule": "E13"}, 1),
            "financial_ttc": ("millions", {"group_rule": "E13", "program": TTC}, 1),
            "corporate_recovery": ("millions", {"row": "5759", "item": "Other Recoveries"}, -1),
            "gas_tax_rest": ("millions", {"row": "5780", "line": "Contributions from reserves"}, -1),
            "reserve_paid": ("millions", {"row": "19646", "item": "Contrib.To Reserve Funds"}, 1),
            "planning_row": ("millions", {"row": "2990", "item": "Contribution From Planning Act Rf"}, -1),
            "one_point": ("debt_at", 40, 1),
            "principal_report": ("typed", "$495M", "2023 financial report, PDF p. 73"),
            "city_interest": ("typed", "$333M", "2023 financial report, PDF p. 83"),
            "studies": ("typed", "$0.3M", "Appendix 3 to the staff budget report, on corporate reserve draws, PDF p. 1"),
            "casino": ("typed", "$34.9M", "budget book, PDF p. 103"),
            "tchc_yearly": ("typed", "$272.8M", "budget book, PDF p. 100"),
            "tchc_first": ("typed", "$23.027M", "agenda item 2023.MPB4.1, PDF p. 7 of our copy"),
            "tchc_second": ("typed", "$10.754M", "agenda item 2023.MPB4.1, PDF p. 7 of our copy"),
        },
        "named_rows": {"2990": "Contribution From Planning Act Rf", "3597": "Miscellaneous", "3616": "Miscellaneous", "5754": "Contributions From Reserve Funds",
                       "5780": "Contributions From Reserve Funds", "5794": "Provincial Grants & Subsidies", "19646": "Contrib.To Reserve Funds"},
        "extra_revenue": [
            ("Expected COVID-19 support", "Provincial support",
             "Money that the City expected from the federal and provincial governments when it set the budget. It wasn't certain. The City had received {covid_received} by the end of 2023. "
             "No document that we found splits it between the two governments."),
        ],
        "surplus_without": [
            ("Without the expected COVID-19 support", "Expected COVID-19 support",
             "What the surplus would be without the {covid} of expected COVID-19 support."),
        ],
        "revenue": {
            "Provincial support": "Provincial subsidies, plus {gas_tax} of gas tax that the City shows as a reserve draw. Leaves out the expected COVID-19 support, on the next line.",
            "Federal support": "Federal subsidies. {child_care} is for Children's Services.",
        },
        "expense": {
            "Direct service costs": "Salaries, benefits, materials and equipment, plus insurance, rentals, phones, training, travel, {financial} of general financial expenses and the property tax the City pays. "
                                    "Less {capital_costs} of costs charged to capital projects.",
            "Outsourcing": "Services bought from others. Child care is the largest part. Includes {hotels} of hotel rent and per diems and {shelter_rentals} of shelter rentals, for people who need housing, "
                           "and {other_expenses} that the City labels only \"Other Expenses\".",
        },
        "steps": [("Costs charged to capital projects", ["C20"],
                   "The capital budget pays back staff and other costs spent on capital projects. Shown as a reduction in cost, not as revenue."),
                  ("Corporate costs and revenues listed on the opposite side", ["C14", "C15", "C16", "C22"],
                   "For example, the costs of collecting a tax now reduce that tax revenue.")],
        "not_steps": {"C23"},
        "steps_footnote": "Development charges ({dev_charges}), Planning Act money ({planning_act}) and the expected COVID-19 support ({covid}, rule C23) aren't steps. "
                          "The City lists them under revenues, and we keep them there. "
                          "The total in the City's budget book is lower than the City's revenues here. It leaves out special property tax levies ({levies}) and the Toronto Atmospheric Fund ({atmospheric}), "
                          "which explain the whole difference (budget book, PDF pp. 99, 106, 134 and 136).",
        "rule_names": {
            "E02": "Recoveries, supplier discounts, and fees and sundry revenue listed among corporate expenses",
            "E11": "Less: staff and other costs charged to capital projects",
            "E12": "Property rented for emergency shelter, which we think is mostly hotel rooms",
            "E13": "General financial expenses, mostly the TTC's",
            "R22": "Expected federal and provincial COVID-19 support, which wasn't certain (the City labels this row \"Provincial Grants & Subsidies\")",
        },
        "change_rules": {
            "C07": UNEXPLAINED_RECOVERY, "C08": PROVINCE_RECOVERIES, "C16": BUDGET_BOOK_FEES, "C20": CAPITAL_PAYS_BACK, "C22": CORPORATE_SUNDRY, "C23": COVID_EXPECTED,
            "J03": PARKING_INFERENCE, "J05": GAS_TAX_NAMED,
        },
        "group_reasons": {
            "E02": UNCERTAIN_OFFSETS, "E08": PURCHASED, "E11": REPAYS_STAFF, "E12": SHELTER_RENTALS, "E13": FINANCIAL_EXPENSES,
            "R07": "Paid by the province. The expected COVID-19 support has its own rule (R22).",
            "R22": "It has a line of its own because it wasn't certain, and because it was to come from two governments (C23).",
        },
        "open_items": [
            ("Money that wasn't certain", None, None, None),
            ("Expected COVID-19 support", ({"rule": "C23"}, -1),
             "We count it as outside revenue, because the budget relied on it, and show it on its own line. It wasn't certain when the budget was set. The City labels the row \"Provincial Grants & Subsidies\" (row 5794), but expected the money from the federal and provincial governments together (budget book, PDF p. 87).",
             "Without it, revenues would be {revenue_without} and the surplus {surplus_without}. The City had received {covid_received} by the end of 2023 (Operating Variance Report, PDF p. 2)."),
            ("Estimates", None, None, None),
            ("Interest share of debt charges", ({"line": "Debt interest"}, 1),
             "The City's file has one line for debt charges. We count {interest_share} as interest, because the City's 2023 financial report takes {principal_report} of principal out of the approved budget (PDF p. 73). The City's own interest on long-term debt in 2023 was {city_interest} (PDF p. 83), which is close.",
             "For each percentage point less interest, the operating surplus would be about {one_point} higher."),
            ("Where the provincial gas tax is", ({"group_rule": "R08"}, -1),
             "No 2023 row names it. We took it from row 5780, a reserve draw. The City's list of corporate reserve draws names the gas tax and accounts for the whole row (Appendix 3 to the staff budget report, PDF p. 1). The other {gas_tax_rest} in that row stays a reserve draw.",
             "Counted as money drawn from reserves, revenues and the surplus would both be lower by this amount."),
            ("Parking Authority's surplus after its dividend", ({"rule": "J03", "line": "To capital"}, 1),
             "We count it as going to capital projects. The notes in the 2023 budget book don't say where it goes. The City's 2024 budget book says so for that year (PDF p. 105).",
             "Another use inside the City wouldn't change the surplus."),
            ("Who pays, or what it's for", None, None, None),
            LABELLED_OTHER,
            ("Corporate salaries", ({"row": "5725", "item": "Full Time - Regular Pay Sap"}, 1),
             "One row in the City's corporate expenses, not in any program. We count it with salaries. The pay of the parking enforcement unit is probably part of it. The City's file doesn't say what the rest is for.",
             "If part of it is for something else, it would move between expense groups. Total expenses wouldn't change."),
            ("Revenue with no named payer", ({"item": ("Sundry Revenue", "Contrib - Other", "Others", "Contrib.-Others"), "type": "revenue"}, -1),
             "We count it as outside revenue. The labels are only \"Sundry Revenue\", \"Contrib - Other\", \"Others\" or \"Contrib.-Others\". Includes the next three items.",
             "The surplus would be lower by any part that came from City reserves. " + EVEN_BOTH),
            ("Sundry revenue in the corporate accounts", ({"row": "5796", "item": "Sundry Revenue"}, -1),
             "We count it as outside revenue. Some of it may be casino money: the budget book lists {casino} of it (PDF p. 103), and no row names a casino. We couldn't match the amounts.",
             "If it came from a City reserve, the surplus would be lower by this amount. If another City program paid it, revenues and expenses would fall equally."),
            ("Transportation Services contribution", ({"row": "20062", "item": "Contrib - Other"}, -1),
             "We count it as outside revenue. The same activity puts {reserve_paid} into a reserve (row 19646), so it looks like outside money on its way there, from street furniture advertising. The division's budget notes describe such a payment (PDF p. 11), but no document names the row.",
             "As above."),
            ("Exhibition Place sundry revenue", ({"row": "3625", "item": "Sundry Revenue"}, -1),
             "We count it as outside revenue. The same service has an expense of exactly the same amount (row 3597), so it may be counted twice. The labels don't say who pays, or what it's for.",
             "If it is the City's own money, revenues and expenses would both be lower by this amount. The surplus wouldn't change."),
            ("Exhibition Place \"municipal\" grant", ({"row": "3630", "item": "Municipal Grants & Subsidies"}, -1),
             "We count it as outside revenue. The same service has an expense of exactly the same amount (row 3616), so it may be counted twice. The label says \"municipal\", but the program's budget notes count the grant as sundry revenue, not as City funding (PDF p. 11).",
             "As above."),
            ("Exhibition Place recoveries", ({"row": "3631", "item": "Other Recoveries"}, -1),
             "The City labels it a recovery, so it reduces expenses.",
             "If it is ordinary income, revenues and expenses would both rise by this amount."),
            ("Provincial money for nurses in schools", ({"row": "16719", "item": "Recoveries From Province"}, -1),
             "One row in Toronto Public Health. The City labels it a recovery, so it reduces expenses. It pays for a COVID-19 program (the program's budget notes, PDF pp. 6 and 18).",
             "Counted as a subsidy, provincial support and expenses would both rise by this amount. The surplus wouldn't change."),
            ("Recoveries and revenue listed among corporate expenses", ({"row": ("5756", "5759", "5760"), "item": ("Fees, Service Charges", "Other Recoveries", "Sundry Revenue")}, -1),
             "Three rows that we use to lower expenses, because the City lists them inside its corporate expenses. The largest, {corporate_recovery}, is labelled \"Other Recoveries\". The file doesn't say what they are for, or what they recover.",
             "If they are ordinary revenue, revenues and expenses would both rise by this amount. The surplus wouldn't change."),
            ("The largest draw on reserves", ({"row": "5754", "item": "Contributions From Reserve Funds"}, -1),
             "We count it as the City's own savings (row 5754). The City's list of corporate reserve draws shows that it is mostly for insurance, employee benefits and sick leave. {studies} of it is development charges (Appendix 3 to the staff budget report, PDF p. 1).",
             "Counting the development charges as revenue would raise revenues and the surplus by {studies}."),
            ("Money drawn from reserves", ({"line": "Contributions from reserves"}, -1),
             "We count it as the City's own savings. The labels say only \"Reserves\" or \"Reserve Funds\". Includes the item above. Some of the rest probably comes from restricted funds, but no row names one.",
             "Any outside money in it would raise revenues and the surplus."),
            ("CreateTO's budget", ({"row": "2111", "program": "CreateTO"}, -1),
             "We count it as outside revenue. We can't tell how much of it the City itself pays.",
             "The part paid by City programs would come out of both revenues and expenses."),
            ("Transfer to local boards and agencies", ({"row": "5751", "item": "Transfer-Local Boards & Agenci"}, 1),
             "We think it is two one-time payments to Toronto Community Housing in Council's budget decision, {tchc_first} and {tchc_second}, which add up to the same amount (agenda item 2023.MPB4.1, PDF p. 7 of our copy). "
             "We treat it as an outside organization, because its own accounts aren't in the City's file.",
             "Including the whole corporation would raise both revenues and expenses. Its yearly subsidy, {tchc_yearly} (budget book, PDF p. 100), isn't in this row. It is inside the Housing Secretariat's rows."),
            ("Income credits", ({"row": "15158", "item": "Income Credits"}, -1),
             "One negative row that lowers grants and transfers. The file doesn't explain it. We left it where the City put it.",
             "If it is really revenue, revenues and expenses would both rise by this amount."),
            ("Judgements about the groups", None, None, None),
            ("Shelter rentals", ({"group_rule": "E12"}, 1),
             "Counted as outsourcing, because we think it is mostly hotel rooms for people who need shelter. The label says only that property is rented.",
             "Counted as ordinary rent, it would move from outsourcing to direct service costs. Total expenses wouldn't change."),
            (HOTEL_RENT[0], (HOTELS_2023, 1), *HOTEL_RENT[2:]),
            ("General financial expenses", ({"group_rule": "E13"}, 1),
             "Counted as direct service costs. The TTC has {financial_ttc} of it. The file doesn't say what it pays for. We think it is mostly insurance and claims.",
             "Counted as grants and transfers, where the City files it, it would move between expense groups. Total expenses wouldn't change."),
            ("Judgements about the circle around the City", None, None, None),
            ("Costs charged to capital projects", ({"rule": "C20"}, -1),
             "The City lists this money from its capital budget as revenue. We use it to lower direct service costs, as the City does in its 2026 file.",
             "Treated as a transfer from capital, expenses would be higher and the surplus lower by this amount. Left as revenue, revenues and expenses would both be higher."),
            RESERVES_FOR_COSTS,
            (DEVELOPMENT_CHARGES[0], ({"rule": "C17"}, -1), *DEVELOPMENT_CHARGES[2:]),
            ("Planning Act money", ({"rule": "C19"}, -1),
             "Counted as revenue, like development charges. It is restricted: the City can't spend it freely. One row, {planning_row} (row 2990), may have the wrong label: the City's reserve forecast shows that program drawing on the Land Acquisition fund instead (PDF p. 22).",
             "Counted as money drawn from reserves, the surplus would be lower by this amount."),
            tax_grants("5749", "Tax Increment Equivalent Grant"),
            ("Property tax the City may pay itself", (PROPERTY_TAX_PAID, 1),
             "City programs budget this for property tax and payments in lieu of it. We left it in.",
             "The part that comes back to the City would come out of both revenues and expenses."),
        ],
        "typed_note": "All the figures in the second column are calculated from the Rows sheet. Amounts in the text that come from a City document give its page.",
        "changes": {1: ["The first version for this year."]},
    },
    # ------------------------------------------------------------------------------ 2022
    "2022": {
        "reviewed": "A separate AI review checked the figures and our changes against the City's file, before this spreadsheet was made. "
                    "That review didn't cover the notes in this spreadsheet. No separate person has checked either one.",
        "figures": {
            "hotels": ("millions", HOTELS_2023, 1),
            "covid": ("millions", {"rule": "C23"}, -1),
            "covid_received": ("typed", "$850.3M", "Operating Variance Report for the year ended December 31, 2022, PDF pp. 1 and 2"),
            "covid_other_table": ("typed", "$867.4M", "Operating Variance Report for the year ended December 31, 2022, PDF pp. 17 and 21"),
            "covid_secured": ("typed", "$19M", "Briefing Note 18, PDF p. 3"),
            "covid_health": ("typed", "$76.6M", "Toronto Public Health's approved 2022 budget notes, PDF p. 21"),
            "covid_capital": ("typed", "$300M", "Operating Variance Report for the year ended December 31, 2022, PDF p. 4"),
            "covid_reserve": ("typed", "$95.3M", "Operating Variance Report for the year ended December 31, 2022, PDF p. 4"),
            "revenue_without": ("without", {"type": "revenue"}, {"rule": "C23"}, -1),
            "surplus_without": ("without", {"type": ("revenue", "expense")}, {"rule": "C23"}, -1),
            "capital_costs": ("millions", {"rule": "C20"}, -1),
            "atmospheric": ("millions", {"program": "Toronto Atmospheric Fund", "type": "revenue"}, -1),
            "shelter_rentals": ("millions", {"group_rule": "E12"}, 1),
            "financial": ("millions", {"group_rule": "E13"}, 1),
            "financial_ttc": ("millions", {"group_rule": "E13", "program": TTC}, 1),
            "other_expenses_shelter": ("millions", {**OTHER_EXPENSES, "program": "Shelter, Support & Housing Administration"}, 1),
            "corporate_salaries": ("millions", {"row": "5159", "item": "Full Time - Regular Pay Sap"}, 1),
            "corporate_services": ("millions", {"row": "5167", "item": "Other Services"}, 1),
            "corporate_sundry": ("millions", {"row": "18701", "item": "Sundry Revenue"}, -1),
            "principal_row": ("millions", {"rule": "C24"}, 1),
            "gas_tax_rest": ("millions", ({"row": "18705", "line": "Contributions from reserves", "rule": "C01"}, {"rule": "J05", "line": "Contributions from reserves"}), -1),
            "draws_unmatched": ("without", {"line": "Contributions from reserves"},
                                ({"row": ("18696", "18256", "18697", "18705"), "rule": "C01"}, {"rule": "J05", "line": "Contributions from reserves"}), -1),
            "reserve_paid": ("millions", {"row": "17838", "item": "Contrib.To Reserve Funds"}, 1),
            "createto": ("millions", {"row": "18422", "item": "Contributions-Local Boards"}, -1),
            "current_paid": ("millions", {"item": "Contribution To Current", "type": "expense"}, 1),
            "one_point": ("debt_at", 41, 1),
            "interest_paid": ("typed", "$375M", "2022 financial report, PDF p. 81"),
            "principal_paid": ("typed", "$465M", "2022 financial report, PDF p. 65"),
            "higher_share": ("typed", "44.6%", "the two figures above: interest as a share of both, 2022 financial report, PDF pp. 65 and 81"),
            "lower_surplus": ("debt_at", 44.6, 0),
            "principal_report": ("typed", "$439M", "2022 financial report, PDF p. 79"),
            "city_interest": ("typed", "$291M", "2022 financial report, PDF p. 87"),
            "tchc_yearly": ("typed", "$275.3M", "budget book, PDF p. 100"),
            "tchc_first": ("typed", "$6.780M", "agenda item 2022.EX30.2, PDF p. 26 of our copy"),
            "tchc_second": ("typed", "$26.842M", "agenda item 2022.EX30.2, PDF p. 26 of our copy"),
        },
        "named_rows": {"203": "Debt Charges", "2088": "Debt Charges - Principal", "3313": "Miscellaneous", "3331": "Miscellaneous",
                       "17838": "Contrib.To Reserve Funds", "18422": "Contributions-Local Boards", "18696": "Contributions From Reserve Funds",
                       "18705": "Contributions From Reserve Funds", "18719": "Provincial Grants & Subsidies"},
        "extra_revenue": [
            ("Expected COVID-19 support", "Provincial support",
             "Money that the City expected from the federal and provincial governments when it set the budget. It wasn't certain. The City received {covid_received}. "
             "No document that we found splits the expected amount between the two governments."),
        ],
        "surplus_without": [
            ("Without the expected COVID-19 support", "Expected COVID-19 support",
             "What the surplus would be without the {covid} of expected COVID-19 support."),
        ],
        "revenue": {
            "Provincial support": "Provincial subsidies, plus {gas_tax} of gas tax that the City shows as a reserve draw. Leaves out the expected COVID-19 support, on the next line.",
            "Federal support": "Federal subsidies, mostly for housing, shelter and child care.",
            "All other revenue": "Investment income, fines, payments in lieu of tax, development charges, the sign tax, Planning Act money and smaller items. "
                                 "The hotel tax comes to zero here, because the City passes all of it on.",
        },
        "expense": {
            "Direct service costs": "Salaries, benefits, materials and equipment, plus insurance, rentals, phones, training, travel, {financial} of general financial expenses and the property tax the City pays. "
                                    "Less {capital_costs} of costs charged to capital projects.",
            "Outsourcing": "Services bought from others. Child care is the largest part. Includes {hotels} of hotel rent and per diems and {shelter_rentals} of shelter rentals, for people who need housing, "
                           "and {other_expenses} that the City labels only \"Other Expenses\". No document that we found explains one corporate row of {corporate_services}.",
        },
        "transfers": {
            "Debt principal": "Repayment of borrowing. An estimate: {principal_share} of the City's row labelled 'Debt Charges'. Also {principal_row} in one row that the City labels as principal.",
        },
        "steps": [("Debt principal in a row of its own", ["C24"],
                   "One small row outside the City's main line for debt charges (row 2088). The City labels it as principal. The file doesn't say what debt it repays."),
                  ("Loan repayments from the City's agencies", ["C25"],
                   "The City's label calls this row a recovery, so it is shown as a reduction in cost. That the payers are the City's own agencies is an inference."),
                  ("Costs charged to capital projects", ["C20"],
                   "The capital budget pays back staff and other costs spent on capital projects. Shown as a reduction in cost, not as revenue."),
                  ("Corporate costs and revenues listed on the opposite side", ["C14", "C15", "C16", "C22"],
                   "For example, the costs of collecting a tax now reduce that tax revenue.")],
        "not_steps": {"C23"},
        "steps_footnote": "Development charges ({dev_charges}), Planning Act money ({planning_act}) and the expected COVID-19 support ({covid}, rule C23) aren't steps. "
                          "The City lists them under revenues, and we keep them there. "
                          "The totals in the City's budget book are lower than the City's totals here. They leave out special property tax levies ({levies}) and the Toronto Atmospheric Fund ({atmospheric}), "
                          "which explain the whole difference (budget book, PDF pp. 99, 101, 103 and 744).",
        "rule_names": {
            "E02": "Recoveries, supplier discounts, and fees and sundry revenue listed among corporate expenses",
            "E11": "Less: staff and other costs charged to capital projects",
            "E12": "Property rented for emergency shelter, which we think is mostly hotel rooms",
            "E13": "General financial expenses, mostly the TTC's",
            "R01": "Other taxes (the City labels this row \"Tax Levy\")",
            "R04": "Less: hotel tax passed on, which is all of it",
            "R22": "Expected federal and provincial COVID-19 support, which wasn't certain (the City labels this row \"Provincial Grants & Subsidies\")",
        },
        "change_rules": {
            "C07": ("Rows labelled \"Other Recoveries\"",
                    "The City's label calls them recoveries, so they lower expenses. The file doesn't say who pays. Two corporate rows are unexplained, so using them to lower expenses is our judgement (see Open items)."),
            "C08": PROVINCE_RECOVERIES,
            "C14": ("Hotel tax passed on",
                    "The City collects this money and passes it on, so it lowers hotel tax revenue. In 2022 it is the whole tax. The files don't say who receives it."),
            "C16": BUDGET_BOOK_FEES, "C20": CAPITAL_PAYS_BACK, "C22": CORPORATE_SUNDRY, "C23": COVID_EXPECTED,
            "C24": ("Debt principal in a row of its own",
                    "The City labels this row as principal. Repaying a loan isn't a cost, so it's a transfer, like the principal share of the main line for debt charges. That is our judgement. The file doesn't say what debt it repays."),
            "C25": ("Loan repayments from the City's agencies",
                    "The City's label calls this row a recovery, so it lowers expenses. That is our judgement. That the payers are the City's own agencies is an inference."),
            "J03": PARKING_INFERENCE,
            "J05": (GAS_TAX_NAMED[0], GAS_TAX_NAMED[1] + " That the smaller draw is from two sick pay funds is an inference."),
        },
        "group_reasons": {
            "E02": UNCERTAIN_OFFSETS,
            "E03": "An estimate. It holds the City's row for debt charges, the entry that takes it out (J04) and the interest share. The row that the City labels as principal isn't here (C24).",
            "E07": "The City buys these from others. Partly a judgement: the label for per diems doesn't say who is paid, {other_expenses} is labelled only \"Other Expenses\", "
                   "and no document that we found explains one corporate row of {corporate_services} (see Open items).",
            "E08": PURCHASED,
            "E09": "The City's own staff, and what supports them. The files don't explain one corporate row of {corporate_salaries} (see Open items).",
            "E11": REPAYS_STAFF, "E12": SHELTER_RENTALS, "E13": FINANCIAL_EXPENSES,
            "R01": "The label says \"Tax Levy\", but it isn't the property tax levy. The amount matches the budget book's line for other tax revenues.",
            "R04": "It lowers hotel tax revenue, so it goes in the same group (C14). In 2022 it is the whole tax.",
            "R07": "Paid by the province. The expected COVID-19 support has its own rule (R22).",
            "R22": "It has a line of its own because it wasn't certain, and because it was to come from two governments (C23).",
        },
        "open_items": [
            ("Money that wasn't certain", None, None, None),
            ("Expected COVID-19 support", ({"rule": "C23"}, -1),
             "We count it as outside revenue, because the budget relied on it, and show it on its own line. The City labels the row \"Provincial Grants & Subsidies\" (row 18719), but expected the money from both governments (budget book, PDF p. 96). "
             "Weeks before Council approved the budget, the City called the support uncertain and said that {covid_secured} had been secured (Briefing Note 18, PDF pp. 1 and 3). "
             "Toronto Public Health's budget notes also say that the province had committed to pay eligible expenses, and list {covid_health} of costs and lost revenue (PDF p. 21).",
             "Without it, revenues would be {revenue_without} and the surplus {surplus_without}. The City received {covid_received} (Operating Variance Report, PDF pp. 1 and 2). Another table in that report has {covid_other_table}, and doesn't explain the difference (PDF pp. 17 and 21). "
             "To cover the shortfall, the report recommends using {covid_capital} of capital funding and {covid_reserve} from a reserve (PDF p. 4)."),
            ("Estimates", None, None, None),
            ("Interest share of debt charges", ({"line": "Debt interest"}, 1),
             "The City's file has one main line for debt charges (row 203). We count {interest_share} as interest, because the City's 2022 financial report takes {principal_report} of principal out of the approved budget (PDF p. 79). The City's own interest on long-term debt in 2022 was {city_interest} (PDF p. 87), which is close.",
             "For each percentage point more interest, the operating surplus would be about {one_point} lower. The report's results for the City and its agencies together, {interest_paid} of interest and {principal_paid} of principal (PDF pp. 81 and 65), give {higher_share}. "
             "The surplus would then be about {lower_surplus} lower."),
            ("Where the provincial gas tax is", ({"group_rule": "R08"}, -1),
             "No 2022 row names it. We took it from row 18705, a reserve draw. The City's list of corporate reserve draws has exactly this amount (Appendix 3 to the staff budget report, PDF p. 1), and the budget book has the same amount, rounded (PDF pp. 99 and 103). "
             "The other {gas_tax_rest} in that row stays a reserve draw. That it comes from two sick pay funds is an inference.",
             "Counted as money drawn from reserves, revenues and the surplus would both be lower by this amount."),
            ("Parking Authority's surplus after its dividend", ({"rule": "J03", "line": "To capital"}, 1),
             "We count it as going to capital projects. The 2022 budget book calls the whole surplus a capital contribution and doesn't mention the dividend there (PDF p. 755). The City's 2024 budget book says for that year that the rest goes to capital (2024 budget book, PDF p. 105).",
             "Another use inside the City wouldn't change the surplus."),
            ("Who pays, or what it's for", None, None, None),
            (*LABELLED_OTHER[:2],
             "We count it as outsourcing. The largest amounts are in the TTC, with Wheel-Trans ({other_expenses_ttc}), Shelter, Support & Housing Administration ({other_expenses_shelter}) and the Toronto Police Service ({other_expenses_police}).",
             LABELLED_OTHER[3]),
            ("Corporate salaries", ({"row": "5159", "item": "Full Time - Regular Pay Sap"}, 1),
             "One row in the City's corporate expenses, not in any program. We count it with salaries, as the City does. The budget book's lines for these expenses don't mention salaries (PDF p. 101), and the files don't explain the row.",
             "If part of it is for something else, it would move between expense groups. Total expenses wouldn't change."),
            ("\"Other Services\" in the corporate accounts", ({"row": "5167", "item": "Other Services"}, 1),
             "One row in the City's corporate expenses. The City files it under \"Service And Rent\", so we count it as outsourcing. No document that we found says what it is for. "
             "It may be money set aside for COVID-19 costs. That is an inference: the City's year-end report mentions such a provision, but not its size or this row (Operating Variance Report, PDF p. 53).",
             "If it isn't an outside expense at all, expenses would be lower and the surplus higher by this amount. In another expense group, the totals wouldn't change."),
            ("Fees in the corporate accounts", ({"row": "18706", "item": "Fees, Service Charges"}, -1),
             "One row in the City's corporate revenues. We count it with user fees and licences, where the City lists it. The files don't say what the fees are for, and the budget book has no line with this name or amount (PDF p. 103).",
             "If it came from a City reserve, the surplus would be lower by this amount. If another City program paid it, revenues and expenses would fall equally."),
            ("Revenue with no named payer", ({"item": ("Sundry Revenue", "Contrib - Other", "Others", "Contrib.-Others"), "type": "revenue"}, -1),
             "We count it as outside revenue. The labels are only \"Sundry Revenue\", \"Contrib - Other\", \"Others\" or \"Contrib.-Others\". Includes the next four items.",
             "The surplus would be lower by any part that came from City reserves. " + EVEN_BOTH),
            ("Transportation Services contribution", ({"row": "19668", "item": "Contrib - Other"}, -1),
             "We count it as outside revenue, from advertising on street furniture. The same activity puts {reserve_paid} into reserves (row 17838). The program's budget notes say that a reserve contribution is paid for by this advertising (PDF pp. 11 and 13), and give its amount, which matches this row (PDF p. 41).",
             "If it were the City's own money, revenues and the surplus would be lower by this amount."),
            ("Sundry revenue in the corporate accounts", ({"row": "18721", "item": "Sundry Revenue"}, -1),
             "We count it as outside revenue. The files don't say what it is.",
             "If it came from a City reserve, the surplus would be lower by this amount. If another City program paid it, revenues and expenses would fall equally."),
            ("Toronto Atmospheric Fund", ({"row": "19278", "item": "Sundry Revenue"}, -1),
             "This is all of the fund's revenue. We count it as outside revenue, but the label doesn't say who pays. The budget book's totals leave the fund out, without a note.",
             "As above."),
            ("Exhibition Place sundry revenue", ({"row": "18543", "item": "Sundry Revenue"}, -1),
             "We count it as outside revenue. The same service has an expense of exactly the same amount (row 3313), so it may be counted twice. The program's budget notes seem to count it with sundry and other revenues (PDF p. 10).",
             "If it is the City's own money, revenues and expenses would both be lower by this amount. The surplus wouldn't change."),
            ("Exhibition Place \"municipal\" grant", ({"row": "18548", "item": "Municipal Grants & Subsidies"}, -1),
             "We count it as outside revenue. The same service has an expense of exactly the same amount (row 3331), so it may be counted twice. The label says \"municipal\", but the program's budget notes seem to count the grant with sundry and other revenues (PDF p. 10).",
             "As above."),
            ("Exhibition Place recoveries", ({"program": "Exhibition Place", "item": "Other Recoveries"}, -1),
             "The City labels them recoveries, so they reduce expenses. The program's budget notes seem to count them with sundry and other revenues (PDF p. 10).",
             "If they are ordinary income, revenues and expenses would both rise by this amount."),
            ("Loan repayments from the City's agencies", ({"row": "18262", "item": "Recovery From Abcs - Loan Repayment"}, -1),
             "The City labels the row a recovery, so it reduces expenses. We read \"Abcs\" as the City's agencies, boards and commissions. We didn't find the rows that pay it, or a split between interest and principal.",
             "If it is ordinary revenue, revenues and expenses would both rise by this amount. The surplus wouldn't change."),
            ("Recoveries and revenue listed among corporate expenses",
             ({"row": ("18260", "18698", "18700", "18701"), "item": ("Other Recoveries", "Fees, Service Charges", "Sundry Revenue")}, -1),
             "Four rows that we use to lower expenses, because the City lists them inside its corporate expense programs. The largest, {corporate_sundry}, is labelled \"Sundry Revenue\". The files don't say what they are for, or what they recover.",
             "If they are ordinary revenue, revenues and expenses would both rise by this amount. The surplus wouldn't change."),
            ("The largest draw on reserves", ({"row": "18696", "item": "Contributions From Reserve Funds"}, -1),
             "We count it as the City's own savings (row 18696). The row names no fund. Amounts in the City's list of corporate reserve draws add up to it: insurance, employee benefits, sick leave and workers' compensation (Appendix 3 to the staff budget report, PDF p. 1). "
             "That part of the sick leave money is in another row is an inference.",
             "Any outside money in it would raise revenues and the surplus."),
            ("Money drawn from reserves", ({"line": "Contributions from reserves"}, -1),
             "We count it as the City's own savings. The labels name no fund. Includes the item above. We haven't matched {draws_unmatched} of it to any fund.",
             "Any outside money in it would raise revenues and the surplus."),
            ("Draws on restricted reserve funds", (101.1, None),
             "Eight funds, including Public Realm, Building Code and Tree Canopy, whose names suggest outside or restricted money. The City's reserve forecast shows these draws (PDF pp. 6, 21 and 23 to 26). "
             "We can't match them to rows, because no label names a fund. They should be in the money drawn from reserves, above. The list isn't complete, and the forecast came with the proposed budget.",
             "Any outside money in them would raise revenues and the surplus, unless it is counted already. The Public Realm fund receives the street furniture money, which we count as revenue."),
            ("Money from City boards and the Parking Authority", ({"item": ("Contributions-Local Boards", "Transfers From Parking Auth"), "type": "revenue"}, -1),
             "We count it as outside revenue, because we can't tell how much of it the City itself pays. The largest amount is CreateTO's, {createto} (row 18422).",
             "The part paid by the City itself would come out of both revenues and expenses."),
            ("Contributions from \"current\"", ({"item": "Contribution From Current", "type": "revenue"}, -1),
             "The label suggests money from the City's own operating budget. Expense rows labelled \"Contribution To Current\" come to {current_paid}, but no row equals another. We left them where the City put them.",
             "If they are the City's own money, revenues and expenses are both too high by about this amount."),
            ("Transfer to local boards and agencies", ({"row": "5182", "item": "Transfer-Local Boards & Agenci"}, 1),
             "We think it is two payments to Toronto Community Housing in Council's budget decision, {tchc_first} and {tchc_second}, which add up to the same amount (agenda item 2022.EX30.2, PDF p. 26 of our copy). "
             "We treat it as an outside organization, because its own accounts aren't in the City's file.",
             "Including the whole corporation would raise both revenues and expenses. Its yearly subsidy, {tchc_yearly} (budget book, PDF p. 100), isn't in this row. It is inside the rows of the Housing Secretariat and of Shelter, Support & Housing Administration."),
            ("Income credits", ({"row": "13610", "item": "Income Credits"}, -1),
             "One negative row that lowers grants and transfers. The file doesn't explain it. We left it where the City put it.",
             "If it is really revenue, revenues and expenses would both rise by this amount."),
            ("Judgements about the groups", None, None, None),
            ("Shelter rentals", ({"group_rule": "E12"}, 1),
             "Counted as outsourcing, because we think it is mostly hotel rooms for people who need shelter. The label says only that property is rented.",
             "Counted as ordinary rent, it would move from outsourcing to direct service costs. Total expenses wouldn't change."),
            (HOTEL_RENT[0], (HOTELS_2023, 1), *HOTEL_RENT[2:]),
            ("Public Health's rent", ({"row": "14961", "item": "Rental Of Prop. (Other Than Office)"}, 1),
             "Counted as a direct service cost. The label says only that property is rented. It may pay for rooms at the Voluntary Isolation Centre (budget book, PDF p. 809). That is an inference.",
             "Counted as outsourcing, it would move between expense groups. Total expenses wouldn't change."),
            ("General financial expenses", ({"group_rule": "E13"}, 1),
             "Counted as direct service costs. The TTC has {financial_ttc} of it. The file doesn't say what it pays for. We think it is mostly insurance and claims.",
             "Counted as grants and transfers, where the City files it, it would move between expense groups. Total expenses wouldn't change."),
            ("Judgements about the circle around the City", None, None, None),
            ("Costs charged to capital projects", ({"rule": "C20"}, -1),
             "The City lists this money from its capital budget as revenue. We use it to lower direct service costs, as the City does in its 2026 file.",
             "Treated as a transfer from capital, expenses would be higher and the surplus lower by this amount. Left as revenue, revenues and expenses would both be higher."),
            RESERVES_FOR_COSTS,
            (DEVELOPMENT_CHARGES[0], ({"rule": "C17"}, -1), *DEVELOPMENT_CHARGES[2:]),
            ("Planning Act money", ({"rule": "C19"}, -1),
             "Counted as revenue, like development charges. Property owners pay it under development agreements (budget book, PDF p. 75).",
             "Counted as money drawn from reserves, the surplus would be lower by this amount."),
            ("Debt principal in a row of its own", ({"rule": "C24"}, 1),
             "Counted as a transfer, because the City labels it as principal (row 2088). The file doesn't say what debt it repays.",
             "Counted as an expense, the surplus would be lower by this amount."),
            tax_grants("5180", "Tax Increment Equivalent Grant"),
            ("Property tax the City may pay itself", (PROPERTY_TAX_PAID, 1),
             "City programs budget this for property tax and payments in lieu of it. We left it in.",
             "The part that comes back to the City would come out of both revenues and expenses."),
        ],
        "typed_note": "The figure in blue was typed in from the City's reserve forecast. The others are calculated from the Rows sheet. Amounts in the text that come from a City document give its page.",
        "changes": {1: ["The first version for this year."]},
    },
    # ------------------------------------------------------------------------------ 2021
    "2021": {
        "reviewed": "A separate AI review checked the figures and our changes against the City's file, before this spreadsheet was made. "
                    "That review didn't cover the notes in this spreadsheet. No separate person has checked either one.",
        "figures": {
            "divisions": ("millions", {"sub_category": "Inter-Divisional Recoveries", "line": "Internal charges"}, -1),
            "charged": ("millions", ({"sub_category": "Inter-Divisional Charges"}, {"rule": "C29"}), 1),
            "recovered": ("millions", ({"sub_category": "Inter-Divisional Recoveries"}, {"rule": "C28"}), -1),
            "federal_shelter": ("millions", {"group_rule": "R09", "program": "Shelter, Support & Housing Administration"}, -1),
            "covid": ("millions", {"rule": "C23"}, -1),
            "covid_unsecured": ("typed", "$611.5M", "budget book, PDF p. 101"),
            "covid_share": ("typed", "60%", "the two lines for COVID-19 recoveries, secured and unsecured, budget book, PDF p. 101"),
            "covid_received": ("typed", "$1,578.3M", "Operating Variance Report for the year ended December 31, 2021, PDF p. 19"),
            "covid_programs": ("typed", "$68M", "budget book, PDF p. 101"),
            "revenue_without": ("without", {"type": "revenue"}, {"rule": "C23"}, -1),
            "surplus_without": ("without", {"type": ("revenue", "expense")}, {"rule": "C23"}, -1),
            "surplus_secured": ("less", {"type": ("revenue", "expense")}, -1, "covid_unsecured"),
            "capital_costs": ("millions", {"rule": "C20"}, -1),
            "atmospheric": ("millions", {"program": "Toronto Atmospheric Fund", "type": "revenue"}, -1),
            "shelter_rentals": ("millions", {"group_rule": "E12"}, 1),
            "shelter_plan": ("typed", "$103.19M", "Briefing Note 27, PDF p. 2"),
            "financial": ("millions", {"group_rule": "E13"}, 1),
            "financial_ttc": ("millions", {"group_rule": "E13", "program": TTC}, 1),
            "other_expenses_parking": ("millions", {**OTHER_EXPENSES, "program": "Toronto Parking Authority"}, 1),
            "corporate_pay": ("millions", CORPORATE_PAY_2021, 1),
            "corporate_sundry": ("millions", {"row": "4951", "item": "Sundry Revenue"}, -1),
            "water_waste": ("millions", WATER_WASTE_2021, 1),
            "reserves_comparable": ("without", {"line": "Contributions to reserves"}, WATER_WASTE_2021, 1),
            "capital_comparable": ("millions", ({"line": "To capital"}, WATER_WASTE_2021), 1),
            "from_current": ("millions", {"rule": "C27"}, -1),
            "parking_deficit": ("millions", {"rule": "C26"}, -1),
            "draws_unmatched": ("without", {"line": "Contributions from reserves"},
                                ({"row": ("4948", "212", "4980"), "rule": "C01"}, {"rule": "J05", "line": "Contributions from reserves"}), -1),
            "reserve_paid": ("millions", {"row": "16730", "item": "Cont To Res Fnds"}, 1),
            "createto": ("millions", {"row": "1972", "item": "Cont - Local Boards"}, -1),
            "one_point": ("debt_at", 41, 1),
            "principal_report": ("typed", "$438M", "2021 financial report, PDF p. 32"),
            "city_interest": ("typed", "$274M", "2021 financial report, PDF p. 39"),
            "lower_share": ("typed", "37%", "the City's own interest as a share of the row for debt charges, 2021 financial report, PDF p. 39"),
            "interest_paid": ("typed", "$361M", "2021 financial report, PDF p. 33"),
            "principal_paid": ("typed", "$471M", "2021 financial report, PDF p. 26"),
            "higher_share": ("typed", "43%", "the two figures above: interest as a share of both, 2021 financial report, PDF pp. 26 and 33"),
            "higher_surplus": ("debt_at", 37, 0),
            "lower_surplus": ("debt_at", 43, 0),
        },
        "named_rows": {"209": "Debt Charges", "217": "Cont From Current", "1972": "Cont - Local Boards", "3431": "Misc", "3434": "Munic Grants/Subs",
                       "4292": "Cont From Current", "4327": "Cont To Current", "4948": "Cont From Res Fund", "4951": "Sundry Revenue", "4960": "Other Expenses",
                       "4969": "Prov Grants/Subs", "4980": "Cont From Res Fund", "4981": "Trans Fr Parking", "10932": "Cont To Res Fnds",
                       "14248": "Cont - Local Boards", "14281": "Cont From Current", "14287": "Cont To Current", "15428": "Cont To Res Fnds", "16730": "Cont To Res Fnds"},
        "leave_out": {"J01", "J02", "J03"},
        "extra_revenue": [
            ("Expected COVID-19 support", "Provincial support",
             "Money that the City expected from the federal and provincial governments when it set the budget. About {covid_share} of it was secured by then. The City's year-end report shows {covid_received} received. "
             "We found no split between the two."),
        ],
        "surplus_without": [
            ("Without the expected COVID-19 support", "Expected COVID-19 support",
             "What the surplus would be without the {covid} of expected COVID-19 support."),
        ],
        "revenue": {
            "Provincial support": "Provincial subsidies, plus {gas_tax} of gas tax that the City shows as a reserve draw. Leaves out the expected COVID-19 support, on the next line.",
            "Federal support": "Federal subsidies. {federal_shelter} is for Shelter, Support & Housing Administration.",
            "All other revenue": "Investment income, fines, payments in lieu of tax, development charges, the sign tax, a smaller tax levy, Planning Act money and smaller items. "
                                 "The hotel tax comes to zero here, because the City passes all of it on.",
        },
        "expense": {
            "Direct service costs": "Salaries, benefits, materials and equipment, plus insurance, rentals, phones, training, travel, {financial} of general financial expenses and the property tax the City pays. "
                                    "Less {capital_costs} of costs charged to capital projects.",
            "Outsourcing": "Services bought from others. Child care is the largest part. Includes {hotels} of hotel rent and per diems and {shelter_rentals} of shelter rentals, for people who need housing, "
                           "and {other_expenses} that the City labels only \"Other Expenses\".",
        },
        "internal_charges": "What City divisions charge each other ({charged}), less what they recover ({recovered}). The two sides should cancel, but the divisions plan to recover more than they are charged. "
                            "The gap is in the City's budget, and we didn't adjust it.",
        "transfers": {
            "Contributions to reserves": "Money set aside. Includes {water_waste} for the capital projects of Toronto Water and Solid Waste, and {levies} from special property tax levies for transit and housing. "
                                         "Our statements for later years show the Water and Waste money on the line To capital. To compare, use {reserves_comparable} here and {capital_comparable} there.",
            "To capital": "Operating money used for capital projects, less {from_current} that the same corporate account receives from current (row 217). "
                          "Leaves out the Water and Waste money, which the City's 2021 file puts into reserves.",
            "Parking Authority dividend": "A one-time dividend that the City receives. No row pays it, and the Authority budgeted a deficit. So we think that it comes from what the Authority earned in earlier years.",
        },
        "extra_transfers": [
            ("Parking Authority earlier earnings", "Parking Authority dividend",
             "Covers the deficit that the Parking Authority budgeted. Council told it to use its earlier earnings, if there was no support from other governments."),
        ],
        "step_words": {
            "Parking Authority dividend": "It seems to come from what the Authority earned in earlier years, so it isn't this year's revenue. No row pays it.",
            "Charges between City divisions": "One division pays another. Counting both sides would count the cost twice. The two sides don't quite cancel, so a small amount stays on the line Internal charges.",
        },
        "steps": [("Parking Authority deficit, covered from earlier earnings", ["C26"], "Money that the Authority earned in earlier years. It isn't new revenue."),
                  ("Contribution from current", ["C27"],
                   "Operating money that Council directs to capital. The City lists this row as revenue. We take it off the amount going to capital projects."),
                  ("Payments between programs, labelled from and to \"current\"", ["C28", "C29"],
                   "They seem to be City programs paying each other, so they are treated like the charges between divisions. That is our judgement."),
                  ("Loan repayments from the City's agencies", ["C25"],
                   "The City's label calls this row a recovery, so it is shown as a reduction in cost. That the payers are the City's own agencies is an inference."),
                  ("Costs charged to capital projects", ["C20"],
                   "The capital budget pays back staff and other costs spent on capital projects. Shown as a reduction in cost, not as revenue."),
                  ("Corporate costs and revenues listed on the opposite side", ["C14", "C15", "C16", "C22"],
                   "For example, the costs of collecting a tax now reduce that tax revenue.")],
        "not_steps": {"C23"},
        "steps_footnote": "Development charges ({dev_charges}), Planning Act money ({planning_act}) and the expected COVID-19 support ({covid}, rule C23) aren't steps. "
                          "The City lists them under revenues, and we keep them there. "
                          "The totals in the City's budget book are lower than the City's totals here. The book's expenses leave out what Toronto Water and Solid Waste put aside for capital ({water_waste}). "
                          "Both of its totals leave out special property tax levies ({levies}) and the Toronto Atmospheric Fund ({atmospheric}). "
                          "The book also shows the Parking Authority's deficit ({parking_deficit}) instead of the revenue that covers it. Together these explain the whole difference (budget book, PDF pp. 101, 103, 105 and 699).",
        "rule_names": {
            "E02": "Recoveries, supplier discounts, and fees and sundry revenue listed among corporate expenses",
            "E11": "Less: staff and other costs charged to capital projects",
            "E12": "Property rented for emergency shelter, which we think is mostly hotel rooms",
            "E13": "General financial expenses, mostly the TTC's",
            "E14": "Payments between City programs, labelled from and to \"current\"",
            "R01": "Other taxes (the City labels this row \"Tax Levy\")",
            "R04": "Less: hotel tax passed on, which is all of it",
            "R22": "Expected federal and provincial COVID-19 support, partly secured (the City labels this row \"Prov Grants/Subs\")",
        },
        "change_rules": {
            "C03": ("Money put into a reserve fund by Capital & Corporate Financing",
                    "It stays inside the City, so it's a transfer. The budget book counts it as operating money for capital projects (\"Capital from Current\")."),
            "C04": ("All other money put into reserves",
                    "The City is setting its own money aside, so it's a transfer, not an expense. Includes the special property tax levies for transit and housing, "
                    "and the money that Toronto Water and Solid Waste put aside for capital projects. For later years, we show that money going to capital."),
            "C07": ("Rows labelled \"Other Recoveries\"",
                    "The City's label calls them recoveries, so they lower expenses. The file doesn't say who pays. Three corporate rows are unexplained, so using them to lower expenses is our judgement (see Open items)."),
            "C08": PROVINCE_RECOVERIES,
            "C12": ("The Parking Authority's dividend, which the City receives",
                    "The Authority budgeted a deficit, and no row pays this dividend. So we think that it comes from what the Authority earned in earlier years. That is an inference. "
                    "Moving it now is a transfer, like a draw on reserves."),
            "C14": ("Hotel tax passed on",
                    "The City collects this money and passes it on, so it lowers hotel tax revenue. In 2021 it is the whole tax. The City's year-end report says that it goes to Destination Toronto (Operating Variance Report, PDF p. 59)."),
            "C16": BUDGET_BOOK_FEES, "C20": CAPITAL_PAYS_BACK, "C22": CORPORATE_SUNDRY,
            "C23": ("Expected COVID-19 support from the federal and provincial governments",
                    "The budget relied on this money, but only part of it was secured. It stays in revenue, on a line of its own. That is our judgement."),
            "C25": ("Loan repayments from the City's agencies",
                    "The City's label calls this row a recovery, so it lowers expenses. That is our judgement. That the payers are the City's own agencies is an inference."),
            "C26": ("Cover for the Parking Authority's deficit",
                    "Council told the Authority to use its earlier earnings for this. Moving them now is a transfer, like a draw on reserves. It isn't new revenue. The City lists it as revenue."),
            "C27": ("Contribution from current, where Capital & Corporate Financing receives it",
                    "The City calls operating money that goes to capital projects \"capital from current\". The budget book sets revenue against that line, so this row lowers the amount going to capital. "
                    "The row is larger than the book's revenue, so part of it may belong elsewhere. That is an inference."),
            "C28": ("Payments labelled \"Cont From Current\", on the side that receives the money",
                    "They seem to be City programs paying each other, so this side lowers expenses, like the charges between divisions (C06). That is our judgement. Some of them match arrangements that the City labelled as inter-divisional in 2019."),
            "C29": ("Payments labelled \"Cont To Current\", on the side that pays",
                    "The other side of C28. The rows stay in expenses, with the charges between divisions."),
            "J05": (GAS_TAX_NAMED[0], GAS_TAX_NAMED[1] + " That the smaller draw is from two sick pay funds is an inference."),
        },
        "group_reasons": {
            "E01": "One division's charge is another's recovery, so the two sides should cancel. In 2021 they don't, because the divisions plan to recover more from Solid Waste than it is charged. The gap is in the City's budget.",
            "E02": UNCERTAIN_OFFSETS,
            "E08": PURCHASED + " The total is after one negative row that the files don't explain (see Open items).",
            "E09": "The City's own staff, and what supports them. The files don't explain {corporate_pay} of corporate pay and benefits (see Open items).",
            "E11": REPAYS_STAFF, "E12": SHELTER_RENTALS, "E13": FINANCIAL_EXPENSES,
            "E14": "They seem to be City programs paying each other, so they go with the other charges between divisions (C28 and C29). That is our judgement.",
            "R01": "The label says \"Tax Levy\", but it isn't the property tax levy. The amount matches the budget book's line for other tax revenues.",
            "R04": "It lowers hotel tax revenue, so it goes in the same group (C14). In 2021 it is the whole tax.",
            "R07": "Paid by the province. The expected COVID-19 support has its own rule (R22).",
            "R22": "It has a line of its own because part of it wasn't secured, and because it was to come from two governments (C23).",
        },
        "open_items": [
            ("Money that wasn't certain", None, None, None),
            ("Expected COVID-19 support", ({"rule": "C23"}, -1),
             "We count it as outside revenue, because the budget relied on it, and show it on its own line. The City labels the row as provincial (row 4969), but expected the money from both governments (Briefing Note 45, PDF p. 3). "
             "The budget book calls {covid_unsecured} of it unsecured. It also says that another {covid_programs} of secured support is inside two programs' budgets (PDF p. 101).",
             "Without any of it, revenues would be {revenue_without} and the surplus {surplus_without}. Without only the unsecured part, the surplus would be {surplus_secured}. "
             "The City's year-end report shows {covid_received} received, which is more than the budget (Operating Variance Report, PDF p. 19)."),
            ("Estimates", None, None, None),
            ("Interest share of debt charges", ({"line": "Debt interest"}, 1),
             "The City's file has one row for debt charges (row 209). We count {interest_share} as interest, because the City's 2021 financial report takes {principal_report} of principal out of the budget (PDF p. 32). "
             "The report doesn't say which lines that covers.",
             "For each percentage point more interest, the operating surplus would be about {one_point} lower. The City's own interest in the report, {city_interest} (PDF p. 39), is {lower_share} of the row. The surplus would then be about {higher_surplus} higher. "
             "The report's results for the City and its agencies together, {interest_paid} of interest and {principal_paid} of principal (PDF pp. 33 and 26), give {higher_share}. The surplus would then be about {lower_surplus} lower."),
            ("Where the provincial gas tax is", ({"group_rule": "R08"}, -1),
             "No 2021 row names it. We took it from row 4980, a reserve draw. The City's list of corporate reserve draws has exactly this amount (staff report appendices, PDF p. 11), and the budget book has the same amount, rounded (PDF p. 105).",
             "Counted as money drawn from reserves, revenues and the surplus would both be lower by this amount."),
            ("The rest of the gas tax row", (({"row": "4980", "rule": "C01"}, {"rule": "J05", "line": "Contributions from reserves"}), -1),
             "It stays a reserve draw. We think that it comes from the sick leave fund and the police sick pay fund, because the amounts fit the City's reserve forecast (PDF pp. 26 and 27).",
             "Counted as revenue, revenues and the surplus would both be higher by this amount."),
            ("Who pays, or what it's for", None, None, None),
            (*LABELLED_OTHER[:2],
             "We count it as outsourcing. The largest amounts are in the TTC, with Wheel-Trans ({other_expenses_ttc}), the Toronto Police Service ({other_expenses_police}) and the Toronto Parking Authority ({other_expenses_parking}).",
             LABELLED_OTHER[3]),
            ("Corporate pay and benefits", (CORPORATE_PAY_2021, 1),
             "Three rows in the City's corporate expenses, not in any program. We count them as direct service costs, as the City lists them. The budget book's table for these expenses has no line for salaries (PDF p. 103). "
             "Part of the money may be for the police parking enforcement unit, and part for employee benefits. That is an inference.",
             "If it isn't an outside expense at all, expenses would be lower and the surplus higher by this amount. In another expense group, the totals wouldn't change."),
            ("Corporate costs labelled only \"Other Expenses\"", ({"row": "4960", "item": "Other Expenses"}, 1),
             "One row inside the City's corporate revenues (row 4960). We count it as a cost of raising those revenues, so it lowers them. The files don't say what it pays for.",
             "Counted as an expense, revenues and expenses would both rise by this amount. The surplus wouldn't change."),
            ("Fees in the corporate accounts", ({"row": "4970", "item": "Fees, Svc Charges"}, -1),
             "One row in the City's corporate revenues. We count it with user fees and licences, where the City lists it. The files don't say what the fees are for, and the budget book has no line with this name or amount (PDF p. 105).",
             "If it came from a City reserve, the surplus would be lower by this amount. If another City program paid it, revenues and expenses would fall equally."),
            ("Revenue with no named payer", ({"item": ("Sundry Revenue", "Contrib - Other", "Cont-Others"), "type": "revenue"}, -1),
             "We count it as outside revenue. The labels are only \"Sundry Revenue\", \"Contrib - Other\" or \"Cont-Others\". Includes the next three items.",
             "The surplus would be lower by any part that came from City reserves. " + EVEN_BOTH),
            ("Street furniture advertising", ({"row": "16738", "item": "Contrib - Other"}, -1),
             "We count it as outside revenue, from advertising on street furniture. The same activity puts {reserve_paid} into reserves (row 16730). Transportation Services' budget notes say that advertising pays for that reserve contribution (PDF p. 10), and give an amount that matches this row (PDF p. 12).",
             "If it were the City's own money, revenues and the surplus would be lower by this amount."),
            ("Sundry revenue in the corporate accounts", ({"row": "4983", "item": "Sundry Revenue"}, -1),
             "We count it as outside revenue. The files don't say what it is.",
             "If it came from a City reserve, the surplus would be lower by this amount. If another City program paid it, revenues and expenses would fall equally."),
            ("Toronto Atmospheric Fund", ({"row": "12803", "item": "Sundry Revenue"}, -1),
             "This is all of the fund's revenue. We count it as outside revenue, but the label doesn't say who pays. The budget book's tables of programs leave the fund out.",
             "If it came from a City reserve, the surplus would be lower by this amount. If another City program paid it, revenues and expenses would fall equally."),
            ("Exhibition Place \"municipal\" grant", ({"row": "3434", "item": "Munic Grants/Subs"}, -1),
             "We count it as outside revenue. The same service has an expense of exactly the same amount (row 3431), so it may be counted twice. The label says \"municipal\", but the program's budget notes count it with sundry and other revenues (PDF p. 19).",
             "If it is the City's own money, revenues and expenses would both be lower by this amount. The surplus wouldn't change."),
            ("Exhibition Place recoveries", ({"program": "Exhibition Place", "item": "Other Recoveries"}, -1),
             "The City labels them recoveries, so they reduce expenses. The program's budget notes count them with sundry and other revenues (PDF p. 19).",
             "If they are ordinary income, revenues and expenses would both rise by this amount."),
            ("Recoveries and revenue in the corporate accounts",
             ({"row": ("216", "4946", "4950", "4951", "4982"), "item": ("Other Recoveries", "Fees, Svc Charges", "Sundry Revenue")}, -1),
             "Five rows that we use to lower expenses, because the City labels them recoveries or lists them inside its corporate expenses. The files don't say what they are for, or what they recover. "
             "One of them, {corporate_sundry} (row 4951), may be a reserve draw that Council approved to start the vacant home tax, because the amount is the same (agenda item 2021.EX21.2, PDF p. 26 of our copy). Nothing ties the row to it.",
             "If they are ordinary revenue, revenues and expenses would both rise by this amount. The surplus wouldn't change. If row 4951 is that reserve draw, the surplus would be {corporate_sundry} lower."),
            ("Loan repayments from the City's agencies", ({"rule": "C25"}, -1),
             "The City labels the row a recovery, so it reduces expenses. We read \"Abcs\" in its label as the City's agencies, boards and commissions. We didn't find the rows that pay it.",
             "If it is ordinary revenue, revenues and expenses would both rise by this amount. The surplus wouldn't change."),
            ("The largest draw on reserves", ({"row": "4948", "item": "Cont From Res Fund"}, -1),
             "We count it as the City's own savings (row 4948). The row names no fund. Amounts in the City's list of corporate reserve draws add up to it: insurance, employee and retiree benefits, sick leave and workers' compensation (staff report appendices, PDF p. 11). "
             "That part of the sick leave money is in another row is an inference.",
             "Any outside money in it would raise revenues and the surplus."),
            ("Money drawn from reserves", ({"line": "Contributions from reserves"}, -1),
             "We count it as the City's own savings. The labels name no fund. Includes the item above. We haven't matched {draws_unmatched} of it to any fund.",
             "Any outside money in it would raise revenues and the surplus."),
            ("Draws on restricted reserve funds", (77.2, None),
             "Eight funds, including Public Realm, Building Code and Tree Canopy, whose names suggest outside or restricted money. The City's reserve forecast shows these draws (PDF pp. 8, 9, 29, 31, 33 and 35 to 37). "
             "We can't match them to rows, because no label names a fund. They should be in the money drawn from reserves, above. The list isn't complete, and the forecast came with the proposed budget.",
             "Any outside money in them would raise revenues and the surplus, unless it is counted already. The Public Realm fund receives the street furniture money, which we count as revenue."),
            ("Money from City boards and the Parking Authority", ({"item": ("Cont - Local Boards", "Trans Fr Parking"), "type": "revenue"}, -1),
             "We count it as outside revenue, because we can't tell how much of it the City itself pays. The largest amount is CreateTO's, {createto} (row 1972).",
             "The part paid by the City itself would come out of both revenues and expenses."),
            ("Toronto Community Housing", (251.0, None),
             "We treat it as an outside organization, because its own accounts aren't in the City's file. This is the City's yearly subsidy to it, from the budget book (PDF p. 102). No row names the subsidy. "
             "It is inside the rows of the Housing Secretariat and of Shelter, Support & Housing Administration, because their expenses equal the book's amounts for the two programs plus the subsidy.",
             "Including the whole corporation would raise both revenues and expenses."),
            ("Income credits", ({"row": "13545", "item": "Income Credits"}, -1),
             "One negative row that lowers grants and transfers. The files don't explain it. We left it where the City put it.",
             "If it is really revenue, revenues and expenses would both rise by this amount."),
            ("Judgements about the groups", None, None, None),
            ("Shelter rentals", ({"group_rule": "E12"}, 1),
             "Counted as outsourcing, because we think it is mostly hotel rooms for people who need shelter. The label says only that property is rented. A City briefing note projects {shelter_plan} for hotels and other open space options in 2021 (Briefing Note 27, PDF p. 2).",
             "Counted as ordinary rent, it would move from outsourcing to direct service costs. Total expenses wouldn't change."),
            HOTEL_RENT,
            ("General financial expenses", ({"group_rule": "E13"}, 1),
             "Counted as direct service costs. The TTC, with Wheel-Trans, has almost all of it ({financial_ttc}). The file doesn't say what it pays for. We think it is mostly insurance and claims.",
             "Counted as grants and transfers, where the City files it, it would move between expense groups. Total expenses wouldn't change."),
            ("Judgements about the circle around the City", None, None, None),
            ("Water and Waste money for capital", (WATER_WASTE_2021, 1),
             "Counted as contributions to reserves, because the City's file labels it that way (rows 15428 and 10932). So does the City's reserve forecast (PDF pp. 13 and 35). The budget book calls it a capital contribution (PDF pp. 399 and 332).",
             "Shown as going to capital, as in our statements for later years, contributions to reserves would be {reserves_comparable} and the line To capital {capital_comparable}. The surplus wouldn't change."),
            ("Costs charged to capital projects", ({"rule": "C20"}, -1),
             "The City lists this money from its capital budget as revenue. We use it to lower direct service costs, as the City does in its 2026 file.",
             "Treated as a transfer from capital, expenses would be higher and the surplus lower by this amount. Left as revenue, revenues and expenses would both be higher."),
            RESERVES_FOR_COSTS,
            DEVELOPMENT_CHARGES,
            ("Planning Act money", ({"rule": "C19"}, -1),
             "Counted as revenue, like development charges. Property owners pay it under development agreements (budget book, PDF p. 53).",
             "Counted as money drawn from reserves, the surplus would be lower by this amount."),
            ("Parking Authority dividend", ({"rule": "C12"}, -1),
             "Counted as a transfer from the Authority's earlier earnings (row 4981). Council called it a special dividend (agenda item 2021.EX21.2, PDF p. 26 of our copy). That it comes from earlier earnings is an inference, because no row pays it and the Authority budgeted a deficit.",
             "Counted as revenue, as the City does, revenues and the surplus would both be higher by this amount."),
            ("Cover for the Parking Authority's deficit", ({"rule": "C26"}, -1),
             "Counted as a transfer from the Authority's earlier earnings (row 14248). Council told the Authority to use them if there was no federal and provincial support for 2021 (the Authority's approved budget notes, PDF p. 6).",
             "Counted as revenue, as the City does, revenues and the surplus would both be higher by this amount."),
            ("Contribution from current", ({"rule": "C27"}, -1),
             "Counted as a transfer (row 217). It lowers the amount going to capital projects, because the budget book sets revenue against capital from current (PDF pp. 101, 103 and 105). The row is larger than the book's revenue. We think that the rest is on the book's line for debt charges.",
             "Counted as revenue, as the City does, revenues and the surplus would both be higher by this amount."),
            ("Payments labelled from and to \"current\"", ({"rule": "C28"}, -1),
             "We think that they are City programs paying each other, so we treat them like the charges between divisions. The 2019 file has the arrangements in four of the rows under the City's inter-divisional labels (rows 4292, 4327, 14281 and 14287 here). The other rows are our judgement.",
             "Left as the City lists them, revenues would be higher by this amount, and expenses too. The surplus wouldn't change."),
            ("Internal charges that don't cancel", ({"line": "Internal charges"}, -1),
             "The divisions plan to recover this much more than they are charged. We left the gap in the statement. Most of it is in what other divisions recover from Solid Waste. The files don't say which side is wrong.",
             "If the City had budgeted the two sides equally, expenses would be higher and the surplus lower by this amount."),
            ("Toronto Water's payment to the conservation authority", ({"rule": "C18"}, -1),
             "Counted once. It is in the City's file twice: as Toronto Water's cost, and as revenue of the Toronto and Region Conservation Authority. The authority's budget notes name Toronto Water as a source (PDF p. 10).",
             "Counted twice, as the City lists it, revenues and expenses would both be higher by this amount."),
            tax_grants("4945"),
            ("Property tax the City may pay itself", (PROPERTY_TAX_PAID, 1),
             "City programs budget this for property tax and payments in lieu of it. We left it in.",
             "The part that comes back to the City would come out of both revenues and expenses."),
        ],
        "typed_note": "The two figures in blue were typed in, from the City's reserve forecast and budget book. The others are calculated from the Rows sheet. Amounts in the text that come from a City document give its page.",
        "changes": {1: ["The first version for this year."]},
    },
}
