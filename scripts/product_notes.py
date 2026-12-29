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

Five more, for a year whose rules or names differ from the shared ones or from its last revision:

- "leave_out" is a set of shared codes that the year doesn't have, such as J01. Their words, their
  steps on the bridge and their line for added rows are left out. Leaving out a code that the year
  does have stops the script, because its rows then have no words.
- "added" lists lines for added rows, like ADDED. If a year has only some of the codes of a shared
  step or line, such as J03 without J01 and J02, the whole shared step and line are left out. The
  codes that the year does have then need a step in its "steps" and a line in "added".
- "step_words" replaces the reasons of the shared steps it names.
- "renamed" gives, for a revision, the statement lines and plain rule names that it renames. Without it, the
  Changes sheet would list a renamed figure as gone and as new, though it hasn't moved.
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
CORPORATE_PAY_2021 = {"row": ("4913", "4914", "4915"), "item": ("Full Time Reg Py Sap", "Sick Pay", "Benefits To Be Dist")}
CORPORATE_PAY_2020 = {"row": ("5051", "5066", "5086"), "item": ("Benefits To Be Dist", "Full Time Reg Py Sap", "Sick Pay")}
CORPORATE_PAY_2019 = {"row": ("15863", "15852", "15853"), "item": ("Full Time Reg Py Sap", "Benefits To Be Dist", "Sick Pay")}
EVEN_BOTH = "If another City program paid some of it, revenues and expenses would fall equally."

OUTSIDE = {"type": ("revenue", "expense")}
DRAWS = ({"rule": "C17"}, {"rule": "C19"})
RESERVES = {"line": ("Contributions to reserves", "Contributions from reserves")}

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
    "levies": ("millions", {"program": "Non-Program Taxation Tax Levy", "line": "To capital"}, 1),
    "divisions": ("millions", {"category": "Inter-Divisional Recoveries", "line": "Internal charges"}, -1),
    "dev_charges": ("millions", {"rule": "C17"}, -1),
    "planning_act": ("millions", {"rule": "C19"}, -1),
    "fair_rent": ("dollars", {"rule": "C34"}, -1),
    "fair_rent_m": ("millions", {"rule": "C34"}, -1),
    "boards": ("millions", {"rule": "C35"}, -1),
    "own_capital": ("millions", {"rule": "C03"}, 1),
    # for the Changes sheet's list of what cbrief-072 changed. 2025 and 2026 have an investment too, and 2019 to 2021 have Water and Waste
    "surplus": ("millions", OUTSIDE, -1),
    "surplus_with_draws": ("millions", (OUTSIDE, *DRAWS), -1),
    "surplus_before": ("millions", (OUTSIDE, *DRAWS), -1),
    "surplus_drop": ("millions", DRAWS, -1),
    "net_reserves": ("millions", RESERVES, 1),
    "net_reserves_before": ("without", (RESERVES, {"rule": "C36"}, {"rule": "C03"}), DRAWS, 1),
}
INVESTMENT_FIGURES = {
    "investment": ("millions", {"rule": "C39"}, 1),
    "surplus_before": ("millions", (OUTSIDE, *DRAWS, {"rule": "C39"}), -1),
    "surplus_drop": ("millions", (*DRAWS, {"rule": "C39"}), -1),
}
WATER_WASTE_FIGURES = {
    "water_waste": ("millions", ({"rule": "C37"}, {"rule": "C42"}), 1),
    "net_reserves_before": ("without", (RESERVES, {"rule": "C36"}, {"rule": "C03"}, {"rule": "C37"}, {"rule": "C42"}), DRAWS, 1),
}
VACANCY = {"vacancy_rows": ("rows", {"item": "Vacancy Adjustments"})}

# The two principles on the pages in docs/, under "The idea behind it"
PRINCIPLES = [
    "First principle: money moved inside the City is neither revenue nor an expense. Money that comes in from outside is revenue. "
    "Money that goes out to pay for something is an expense. Money that moves from one City account to another is neither, so we list it separately, as an internal transfer. "
    "Repaying debt principal does send money out, but it lowers what the City owes, so it isn't an expense. Interest is. "
    "An investment isn't an expense either, because it adds to what the City owns. "
    "Money drawn from a reserve came in earlier, so we don't count it as revenue either, although the City's budget does. The one exception is the provincial gas tax, which is our correction to the City's record.",
    "Second principle: recoveries and discounts reduce the cost or revenue they belong to. We call these offsets. "
    "The test: we offset an amount only if it recovers part of that expense, or is a cost of raising that revenue. "
    "Rebates, refunds and taxes that won't be collected also lower revenue. Other money from outside stays in revenue, even if it helps pay for a particular cost. "
    "In a few cases the City's files don't show what an amount recovers. An offset lowers revenues and expenses by the same amount, so it never changes the surplus.",
]

REVENUE = [
    ("Property tax and special levies", "The property tax levy and supplementary taxes, less tax that isn't expected to be collected. "
     "Includes {levies} from special levies for transit and housing projects, which goes to capital (see To capital)."),
    ("Provincial support", "Provincial subsidies, plus {gas_tax} of gas tax that the City shows as a reserve draw. Counting the gas tax here is our correction to the City's record."),
    ("Federal support", "Federal subsidies. {child_care} is for child care."),
    ("User fees and licences", "Transit fares, waste fees after rebates, licences, permits and other fees."),
    ("Sale of water", "Water and wastewater charges."),
    ("Land transfer tax", "The City's own tax on property sales."),
    ("All other revenue", "Investment income, fines, hotel and vacant home taxes, payments in lieu of tax and smaller items."),
]
EXPENSE = [
    ("Direct service costs", "Salaries, benefits, materials and equipment, plus insurance, rentals, phones, training, travel and the property tax the City pays."),
    ("Outsourcing", "Services bought from others. Child care is the largest part. Includes {hotels} of hotel rent and per diems for people who need housing, and {other_expenses} that the City labels only \"Other Expenses\"."),
    ("Grants and transfers", "Payments to people and organizations, including social assistance and housing."),
    ("Debt interest", "An estimate: {interest_share} of the City's row labelled 'Debt Charges'."),
    ("Offsets", "Costs recovered from others, supplier discounts and similar items. They reduce expenses. Includes {boards} that City programs receive, probably from City agencies and boards."),
]
TRANSFERS = [  # the first two must stay first, because the statement shows their subtotal
    ("Contributions to reserves", "Money set aside, except what the City's documents say is for capital projects (see To capital). Some of the rest, such as the vehicle reserves, also pays for capital."),
    ("Contributions from reserves", "Money drawn from reserves for this budget, including development charges and Planning Act money. The City's budget counts it as revenue. We don't, because it came in earlier. "
     "Leaves out the provincial gas tax, which we count as revenue: our correction to the City's record."),
    ("To capital", "Operating money used for capital projects. Includes what Toronto Water, Solid Waste and the Parking Authority set aside, {levies} from special property tax levies, and what the City calls capital from current. "
     "The City labels some of it as contributions to reserves."),
    ("Debt principal", "Repayment of borrowing. An estimate: {principal_share} of the City's row labelled 'Debt Charges'."),
    ("Parking Authority dividend", "Paid by the Parking Authority and received by the City, so it comes to zero."),
]

DIVISIONS = "Charges between City divisions aren't shown. The charges ({divisions}) and the matching recoveries come to zero."

# Plain names for the approved rules, in the order shown on the bridge
STEPS = [
    ("Add the surpluses of Water, Waste and Parking", ["J01", "J02", "J03"],
     "The City's file leaves out where these surpluses go: capital projects and, for Parking, partly a dividend to the City."),
    ("Debt principal", ["J04"], "Repaying a loan isn't a cost. The {principal_share} share is an estimate."),
    ("Money put into reserves", ["C02", "C04"], "The City is setting its own money aside."),
    ("Money taken from reserves", ["C01", "C17", "C19"], "The City's budget counts this as revenue. We don't, because the money came in earlier. Includes development charges and Planning Act money."),
    ("Provincial gas tax", ["J05"], "The City lists it as a reserve draw. We count it as provincial revenue: our correction to the City's record."),
    ("Contributions to capital already in the file", ["C03", "C05", "C36"],
     "Money for the City's own capital projects. The City labels some of it as contributions to reserves, but its documents say that it is for capital."),
    ("Parking Authority dividend", ["C12"], "Paid by one part of the City to another."),
    ("Charges between City divisions", ["C06"], "One division pays another. Counting both sides would count the cost twice."),
    ("Recoveries and supplier discounts", ["C07", "C08", "C09"], "Shown as a reduction in cost, not as revenue."),
    ("Toronto Water's payment to the conservation authority", ["C18"], "The file lists it twice. It is now counted once."),
    ("Rebates, refunds and uncollected tax", ["C10", "C11", "C13"], "Shown as a reduction in revenue, not as a cost."),
    ("Money from City agencies and boards", ["C35"],
     "It repays programs for services they provide, so it is shown as a reduction in their costs, not as revenue. That the payers are City agencies and boards is probable, not certain."),
    ("Exhibition Place's rent subsidy", ["C34"], "The City pays itself, so the revenue cancels the cost that it pays for."),
]

# The entries that we added, as the sheet By City category groups them
ADDED = [
    ("Surpluses of Water, Waste and Parking", ["J01", "J02", "J03"]),
    ("Debt charges split into interest and principal", ["J04"]),
    ("Provincial gas tax taken from a reserve draw", ["J05"]),
]

# Rules that move nothing between revenues, expenses and transfers, so they aren't steps on the bridge
NOT_STEPS = {"D01", "D02"}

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
    "R05": "Property tax levy, with the special levies, and supplementary taxes",
    "R06": "Less: tax billed but not expected to be collected",
    "R07": "Provincial subsidies",
    "R08": "Provincial gas tax (our correction to the City's record)",
    "R09": "Federal subsidies",
    "R10": "Sale of water",
    "R11": "Less: waste fee rebates and refunds",
    "R12": "User fees, licences and permits",
    "R13": "Investment income",
    "R14": "Fines and penalties",
    "R15": "Payments in lieu of tax",
    "R17": "Less: costs of collecting taxes and earning investment income",
    "R18": "Miscellaneous revenue and other subsidies",
    "R19": "Donations",
    "E17": "Exhibition Place's rent subsidy for the Royal Agricultural Winter Fair",
}

# The Rules sheet. Each change rule and added entry: what it means, and why
CHANGE_RULES = {
    "C01": ("Money taken from reserves",
            "The City's budget counts money taken from a reserve as revenue. We don't, because it came in earlier. Reserve draws that hold money from outside the City have codes of their own: C17, C19 and J05."),
    "C02": ("Money put into reserves for running costs: insurance, vehicles and sick leave",
            "It stays inside the City, so it's a transfer, not an expense. It works much like a running cost, so it has its own code."),
    "C03": ("Money for capital that the City labels as contributions to reserve funds, such as \"Capital from Current\"",
            "It goes to the City's own capital projects, so it's a transfer to capital, not an expense."),
    "C04": ("All other money put into reserves",
            "The City is setting its own money aside, so it's a transfer, not an expense."),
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
            "Developers paid this money into a reserve fund, in this year or earlier. We count taking it out as a transfer, like any other money from reserves. The budget book counts it as a reserve draw too."),
    "C18": ("Toronto Water's payment, where the conservation authority receives it",
            "The file lists the money twice: as Toronto Water's cost, and inside the budget of the Toronto and Region Conservation Authority. Taking the authority's revenue off expenses counts it once."),
    "C19": ("Planning Act money",
            "Property owners pay it. The budget books call it contributions from property owners (2019, PDF p. 54) and from property developers (2026, PDF p. 80). "
            "It goes into a reserve fund first, so we count taking it out as a transfer, as with development charges."),
    "C34": ("Exhibition Place's rent subsidy for the Royal Agricultural Winter Fair, where Exhibition Place receives it",
            "The City pays itself: Exhibition Place lists {fair_rent} as revenue and the same amount as a cost, in Outsourcing. This row now lowers that cost, so the pair comes to zero. "
            "The 2020 Exhibition Place budget notes say what it is (PDF p. 17)."),
    "C35": ("Money that City programs receive from City agencies and boards, and from the Parking Authority",
            "It repays programs for services they provide, so it lowers their costs. CreateTO and Fleet Services receive the most. "
            "No row in the City's file pays it, so the payers can't be traced. That they are City agencies and boards is probable, from the labels and the 2020 Fleet Services budget notes (PDF p. 1). "
            "Counting it as an offset is our judgement."),
    "C36": ("Special property tax levies for transit and housing projects",
            "The money goes to the City's own capital projects, so it's a transfer to capital, not an expense. The City labels it as a contribution to reserve funds."),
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
            "One added row takes out a City row of reserve draws. Two put it back, as {gas_tax} of provincial revenue and a smaller reserve draw, so this entry comes to zero. Counting it as revenue is our correction to the City's record. That the gas tax is in this row is an inference."),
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
    "R08": "Provincial money that the City lists as a reserve draw. Counting it as revenue is our correction to the City's record (J05).",
    "R09": "Paid by the federal government.",
    "R10": "Water charges have their own line. The City files them under Taxation.",
    "R11": "They lower the fees that they relate to (C10 and C11).",
    "R12": "Paid by the people and businesses that use the service.",
    "R13": "Interest, other investment earnings and dividends. Two inferences: that the dividends in the budget book are in these rows, and that one row is interest on late taxes.",
    "R14": "Paid by people outside the City. Penalties for late property tax are probably under investment income instead (R13). That is an inference.",
    "R15": "Paid by governments on property that is exempt from property tax.",
    "R17": "They lower the revenue that they help to raise (C15). The City's file doesn't say which revenue each one belongs to.",
    "R18": "Outside money that fits no other line. Some payers aren't named in the City's file.",
    "R19": "Too small for a line of their own.",
    "E17": "It lowers the cost that it pays for, which is in Outsourcing, so the two cancel there (C34).",
}
# Words for the Rules sheet that only some years use
BUDGET_BOOK_FEES = ("Fees listed among corporate expenses",
                    "The budget book counts this row among corporate expenses, so it lowers them. The files don't explain it, so this is our judgement.")
CORPORATE_SUNDRY = ("Sundry revenue listed among corporate expenses",
                    "The City lists this row beside its corporate expenses, so it lowers them. The files don't explain it, so this is our judgement.")
CAPITAL_PAYS_BACK = ("Costs charged to capital projects",
                     "The capital budget pays operating programs back for staff and other costs spent on capital projects. Those costs are already listed, so this lowers them. It isn't outside revenue.")
CHILDCARE_CAPITAL = {"C03": ("Money for childcare buildings, in the row of Capital & Corporate Financing",
                             "The City labels it as a contribution to a reserve fund. It goes to the City's own capital projects, so it's a transfer to capital, not an expense.")}
# 2019 to 2021: the money that Toronto Water and Solid Waste save for capital projects, which later files leave out
WATER_WASTE_RULES = {
    code: (who + "'s money for capital projects",
           "The City labels it as a contribution to reserve funds, but the budget book calls it a capital contribution. It goes to the City's own capital projects, so it's a transfer to capital, not an expense.")
    for code, who in (("C37", "Toronto Water"), ("C42", "Solid Waste"))}
WATER_WASTE_STEP = ("Money that Toronto Water and Solid Waste save for capital projects", ["C37", "C42"],
                    "The City labels it as contributions to reserves. The budget book calls it a capital contribution.")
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
                 "Counting it as revenue is our correction to the City's record. The City's list of corporate reserve draws names the gas tax.")

RESERVES_FOR_COSTS = (
    "Reserves for running costs", ({"rule": "C02"}, 1),
    "Money set aside for insurance, vehicles and sick leave. We count it as a transfer to reserves.",
    "Counted as a cost, expenses would be higher and the surplus lower by this amount.")
DEVELOPMENT_CHARGES = (
    "Development charges", ({"item": "Cont Frm Dev Chg Rf"}, -1),
    "The City labels it a draw from reserves. Developers paid it into a reserve fund first, so we don't count it as revenue when it comes out.",
    "Counted as revenue, because developers pay it, revenues and the surplus would be higher by this amount.")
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


def planning_act_item(extra=""):
    return ("Planning Act money", ({"rule": "C19"}, -1),
            "Counted as money drawn from reserves, like development charges. It is restricted: the City can't spend it freely." + extra,
            "Counted as revenue, because property owners pay it, revenues and the surplus would be higher by this amount.")


OLD_DRAWS = ("The labels name no fund, apart from development charges and Planning Act money. Includes {what}. We haven't matched {{draws_unmatched}} of the rest to any fund.")
OUTSIDE_FIRST = "Some of this money may first have come from outside the City. Any part that we should count as revenue would raise revenues and the surplus."


def money_drawn(labels):
    return ("Money drawn from reserves", ({"line": "Contributions from reserves"}, -1),
            "We count it as a transfer, because the money came in earlier. " + labels,
            OUTSIDE_FIRST)


def water_waste(rows, forecast, book):
    """The open item for rules C37 and C42, 2019 to 2021. rows, forecast, book: the City's rows, and the pages in the reserve forecast (None: not cited) and the budget book."""
    also = f", and so does the City's reserve forecast (PDF pp. {forecast})" if forecast else ""
    return ("Water and Waste money for capital", (({"rule": "C37"}, {"rule": "C42"}), 1),
            f"Counted as going to capital, because the budget book calls it a capital contribution (PDF pp. {book}). The City's file labels it as contributions to reserve funds ({rows}){also}.",
            "Counted as contributions to reserves, the money would move from one transfer line to another. The surplus wouldn't change.")


def hydro_dividend(amount, row, why):
    """The amount is typed, in millions, because the City's row holds other income too. why: the evidence, with its page."""
    return ("Dividend, probably from Toronto Hydro", (amount, None),
            "We count it as outside revenue, because we treat Toronto Hydro as an outside organization. It is part of row " + row + ". " + why,
            "Counted as money from inside the City, revenues and the surplus would be lower by this amount.")


def investment(row, item):
    return ("Investment, probably in Toronto Hydro", ({"row": row, "item": item}, 1),
            "We count it as an investment, not an expense, because it adds to what the City has in a company that it owns. The row (" + row + ") doesn't name Toronto Hydro. "
            "The City describes a yearly investment of the same amount (2025 financial report, PDF p. 52).",
            "If it is an ordinary grant, expenses would be higher and the surplus lower by this amount.")


def tax_grants(row, item="TIEGs"):
    return ("Tax grants to developers", ({"row": row, "item": item}, 1),
            "Counted as an expense, because they go to outside parties and the City budgets them as a cost.",
            "Treated as a rebate, revenues and expenses would both be lower by this amount. The surplus wouldn't change.")


def boards(row, extra="", extra_if=""):
    """The open item for rule C35. The year needs a figure "createto" for CreateTO's row, and the row in "named_rows"."""
    return ("Money from City agencies and boards", ({"rule": "C35"}, -1),
            "We use it to lower the costs of the programs that receive it, as recoveries. CreateTO receives the most, {createto} (row " + row + "), and Fleet Services the next most. "
            "The labels say that it comes from local boards or the Parking Authority, but no row in the City's file pays it. That the payers are City agencies and boards is probable, not certain." + extra,
            "Counted as revenue, as the City lists it, revenues and expenses would both be higher by this amount. The surplus wouldn't change." + extra_if)


def corporate_fees(row, how, item="Fees, Svc Charges"):
    """The open item for the fees row in the corporate revenues. how: the sentences after the first."""
    return ("Fees in the corporate accounts", ({"row": row, "item": item}, -1),
            "We count it with user fees and licences, where the City lists it (row " + row + "). " + how,
            "If it came from a City reserve, the surplus would be lower by this amount. If another City program paid it, revenues and expenses would fall equally.")


FEES_NOT_TAGS = ("The files don't say what it is for. In earlier years most of it was probably parking tag revenue, but here that doesn't work: "
                 "the fines in the corporate accounts alone are more than the budget book's parking tag revenue ({page}).")


# 2022 to 2026: payments labelled from and to "current", as in 2020 and 2021 (rules C28, C29 and E14)
def current_rules(received, paid):
    return {
        "C28": (f"Payments labelled \"{received}\", on the side that receives the money",
                "They seem to be City programs paying each other, so this side lowers expenses, like the charges between divisions (C06). That is our judgement, as for 2020 and 2021."),
        "C29": (f"Payments labelled \"{paid}\", on the side that pays",
                "The other side of C28. The rows stay in expenses, with the charges between divisions."),
    }


CURRENT_FIGURES = {
    "charged": ("millions", ({"category": "Inter-Divisional Charges"}, {"rule": "C29"}), 1),
    "recovered": ("millions", ({"category": "Inter-Divisional Recoveries"}, {"rule": "C28"}), -1),
    "from_current_all": ("millions", {"rule": "C28"}, -1),
}
CURRENT_STEP = ("Payments between programs, labelled from and to \"current\"", ["C28", "C29"],
                "They seem to be City programs paying each other, so they are treated like the charges between divisions. That is our judgement.")
CURRENT_NAME = {"E14": "Payments between City programs, labelled from and to \"current\""}
CURRENT_REASONS = {
    "E01": "One division's charge is another's recovery, so the two sides cancel. They share the line Internal charges with the payments labelled from and to \"current\" (E14), which don't cancel.",
    "E14": "They seem to be City programs paying each other, so they go with the other charges between divisions (C28 and C29). That is our judgement.",
}
CURRENT_LINE = ("What City divisions charge each other ({charged}), less what they recover ({recovered}). Both include the payments that the City labels from and to \"current\", which we treat the same way. "
                "The divisions' own charges and recoveries cancel. The payments labelled from and to \"current\" don't, so a small amount is left. It is in the City's budget, and we didn't adjust it.")


def from_current(who):
    return ("Payments labelled from and to \"current\"", ({"rule": "C28"}, -1),
            "We think that they are City programs paying each other, so we treat them like the charges between divisions, as for 2020 and 2021. " + who,
            "Left as the City lists them, revenues and expenses would both be higher by this amount. The surplus wouldn't change.")


# 2025 and 2026: a payment that is probably an investment in Toronto Hydro
INVESTMENT_LINE = ("Investments", "Debt principal", "A payment of {investment}, probably an investment in Toronto Hydro. The City's files don't name who gets it. "
                   "It adds to what the City has in a company that it owns, so it isn't an expense.")
INVESTMENT_STEP = ("Investment, probably in Toronto Hydro", ["C39"], "It adds to what the City has in a company that it owns, so it isn't an expense. The City's files don't name who gets it.")
INVESTMENT_RULE = {"C39": ("A payment to local boards and agencies, probably an investment in Toronto Hydro",
                           "The City describes a yearly investment of the same amount (2025 financial report, PDF p. 52). An investment adds to what the City owns, so it isn't an expense. "
                           "The City's files don't name who gets it, so this is an inference.")}

# The review of each year's last published revision, and what the new one changes (cbrief-034, cbrief-067, cbrief-072). The note must stay true after its review and after it is published
def last_review(revision, change="changes some figures and notes, which the Changes sheet lists"):
    return (f"An AI review of all eight years, on 2026-12-21, covered revision {revision}. This revision {change}. "
            "It is published only after a separate AI review. No separate person has checked it.")


# Lines of the statement, and plain names of grouping rules, that a revision renames: old name, then new name. export_products.py
# uses them to compare a figure with the same figure under its old name. A year's "renamed" says which revision they belong to
SPECIAL_LEVIES_NAMES = {
    "Property tax": "Property tax and special levies",
    "Property tax levy and supplementary taxes": "Property tax levy, with the special levies, and supplementary taxes",
}

# Changes in the update of all eight years, for the Changes sheet
CHANGE_FAIR_RENT = ("Exhibition Place's {fair_rent} rent subsidy for the Royal Agricultural Winter Fair is now taken out of both revenues and Outsourcing, because the City pays itself (rules C34 and E17). "
                    "Revenues and expenses are each {fair_rent_m} lower. The surplus is unchanged.")
CHANGE_BOARDS = ("Money that City programs receive from City agencies and boards, and from the Parking Authority, now lowers the programs' costs on the line Offsets, instead of counting as revenue (rule C35). "
                 "Revenues and expenses are each {boards} lower. The surplus is unchanged.")
CHANGE_CURRENT = ("Payments that the City labels from and to \"current\" are now internal charges, as in 2020 and 2021 (rules C28, C29 and E14). "
                  "Revenues and expenses are each {from_current_all} lower. What is left of the internal charges is now on a line of its own. The surplus is unchanged.")
CHANGE_GRANT_ITEM = "The open item on Exhibition Place's \"municipal\" grant is gone, because rule C34 now takes the grant out."
CHANGE_GOOGLE = "The sheets By City category and Rules say that downloads from Google Sheets can round their amounts slightly, and that the .ods file in the Products folder is exact."
CHANGE_GRANT_R18 = "The open item on Exhibition Place's \"municipal\" grant is gone, and so is the mention of it in the reason for rule R18, because rule C34 now takes the grant out."
CHANGE_PLANNING = "Planning Act money is described as paid by property owners, mostly developers, as two budget books say."
CHANGE_TERMS = "The top of the Statement sheet says that these are approved budget amounts, not actual results."
CHANGE_REVIEW = "The top of the Statement sheet says how this revision is reviewed."
CHANGE_TO_CAPITAL = "The note on the line To capital says how to compare it with 2019 to 2021, when the City labelled the Water and Waste money as contributions to reserves. The note is gone now, because our lines can now be compared much more closely across the eight years."
CHANGE_WHY = "On the Rules sheet, the heading \"Why\" lines up with its text."
CHANGE_RULES_SHEET = "A Rules sheet explains every code in the Rows sheet."
# The renamed line (cbrief-034)
CHANGE_LEVIES = [
    "The line Property tax is now called Property tax and special levies, and its note gives the amount of the levies. They were always in this line. No figure changed.",
    "To match, the plain name of rule R05 mentions the special levies. The columns that show the line's name are wider, and the top of the Statement sheet says which revision the last review covered.",
]
# The wording of cbrief-067, for each year's next revision
CHANGE_OWNERS = "The notes on Planning Act money (rule C19) say that property owners pay it, and no longer add \"mostly developers\". That was our wording, and no budget book says it. This changes no figure."


# What cbrief-072 changed, for each year's next revision. The pages in docs/ list the same changes
LEVIES_TO_CAPITAL = "the special property tax levies ({levies})"
CHILDCARE_TO_CAPITAL = " and {own_capital} for childcare buildings"
CURRENT_TO_CAPITAL = " and the City's \"capital from current\" ({own_capital})"
WASTE_TO_CAPITAL = ", what Toronto Water and Solid Waste save for capital projects ({water_waste})"


def audit_fixes(to_capital, investment=False, own=()):
    """to_capital: the money that moved to the line To capital. own: the changes that only this year has."""
    return [
        "The operating surplus is {surplus_drop} lower: {surplus}, not {surplus_before}. Development charges ({dev_charges}) and Planning Act money ({planning_act}) that the City takes out of reserve funds no longer count as revenue. "
        + ("In the other direction, a {investment} payment, probably an investment in Toronto Hydro, no longer counts as an expense. " if investment else "") + "The other changes don't affect it.",
        "Money from reserves is now a transfer, with one exception. The City's budget counts it as revenue. We don't, because it came in earlier. "
        "If development charges and Planning Act money still counted, the surplus would be {surplus_with_draws}.",
        "The exception is the provincial gas tax, {gas_tax}, which stays in revenue. The notes now say that this is our correction to the City's record.",
        *(["The {investment} payment is now on a line of its own, Investments, among the transfers. It was in Grants and transfers. Expenses are lower by the same amount."] if investment else []),
        *own,
        f"Most money for capital projects is now on the line To capital, even where the City labels it as a contribution to reserves. This moves {to_capital}. "
        "The City labels them as contributions to reserve funds, and we showed them that way too. Its documents say that the money is for capital projects. "
        "Some stays under reserves, where the City's label puts it, because we change the City's labels as little as we can. The largest amounts are for the vehicle reserves and, from 2019 to 2023, about $40 million a year for the Capital Financing Reserve.",
        "So Net reserves is now {net_reserves}. It was {net_reserves_before}. Part of the change is the development charges and Planning Act money. This doesn't mean that the City's reserves shrink by that amount: see the note on that line.",
        "The reserve and capital lines can now be compared much more closely across the eight years.",
        "The top of the Statement sheet gives the licence for our own work.",
        CHANGE_OWNERS,
    ]


YEARS = {
    # ------------------------------------------------------------------------------ 2026
    "2026": {
        "reviewed": "Separate AI reviews checked the figures and our changes against the City's file. " + last_review(4),
        "renamed": {4: SPECIAL_LEVIES_NAMES},
        "figures": {
            **VACANCY, **CURRENT_FIGURES, **INVESTMENT_FIGURES,
            "createto": ("millions", {"row": "1981", "item": "Cont - Local Boards"}, -1),
            "to_police": ("millions", {"row": "14046", "item": "Cont To Current"}, 1),
            "lower_surplus": ("debt_at", 44, 0),
            "lower_surplus_45": ("debt_at", 45, 1),
            "share_45": ("typed", "45%", "our 42% and the 3 points by which the same method was low for 2025: 2024 financial report, PDF p. 60, and 2025 financial report, PDF p. 12"),
            "estimate_2025": ("typed", "40%", "the payment schedule in the 2024 financial report, PDF p. 60"),
            "report_2025": ("typed", "43%", "from the principal in the 2025 financial report, PDF p. 12"),
            "share_44": ("typed", "44%", "read by eye from the chart in the budget book, PDF p. 88"),
            "tchc_budget": ("typed", "$672.1M", "budget book, PDF p. 151"),
        },
        "named_rows": {"6069": "Trns-Local Bds & Agc", "6079": "Investment Income", "1981": "Cont - Local Boards", "6070": "Cont From Res Fund", "6071": "Cont From Reserves", "6072": "Fees, Svc Charges", "14046": "Cont To Current"},
        "revenue": {},
        "expense": {},
        "internal_charges": CURRENT_LINE,
        "extra_transfers": [INVESTMENT_LINE],
        "steps": [CURRENT_STEP, INVESTMENT_STEP,
                  ("Corporate costs and fees listed on the opposite side", ["C14", "C15", "C16"],
                   "For example, the costs of collecting a tax now reduce that tax revenue.")],
        "not_steps": set(),
        "steps_footnote": "",
        "rule_names": CURRENT_NAME,
        "change_rules": {**current_rules("Cont From Current", "Cont To Current"), **INVESTMENT_RULE},
        "group_reasons": {
            **CURRENT_REASONS,
            "R13": "Interest, other investment earnings and dividends. That one row is interest on late taxes is an inference.",
        },
        # Title, (filter, sign) or a typed amount, what was assumed, what changes if it's wrong
        "open_items": [
            ("Estimates", None, None, None),
            ("Interest share of debt charges", ({"line": "Debt interest"}, 1),
             "The City's file has one line for debt charges. We count {interest_share} as interest, based on the payment schedule in the City's 2025 financial report (PDF p. 58).",
             "A chart in the budget book suggests about {share_44} (PDF p. 88). The operating surplus would be about {lower_surplus} lower. For 2025, the payment schedule gave {estimate_2025}, and the City's report after the year gave {report_2025}. If 2026 is out by as much, interest is {share_45}, and the surplus is {lower_surplus_45} lower."),
            ("Where the provincial gas tax is", ({"group_rule": "R08"}, -1),
             "We count it as provincial support, which is our correction to the City's record. No 2026 row names it. We took it from row 6070, a reserve draw. The amount is in the budget book (PDF p. 267).",
             "It could be in row 6071 instead. The totals would be the same. Counted as a transfer, revenues and the surplus would be lower by this amount."),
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
            corporate_fees("6072", FEES_NOT_TAGS.format(page="budget book, PDF p. 267")),
            hydro_dividend(40.0, "6079", "The figures for 2025 point to Toronto Hydro: the City budgeted the same amount of dividend income (2025 budget book, PDF p. 107) as Hydro paid it (2025 financial report, PDF p. 81)."),
            money_drawn("Most of the labels say only \"Reserves\" or \"Res Fund\"."),
            ("Exhibition Place recoveries", ({"row": "3665", "item": "Other Recoveries"}, -1),
             "The City labels it a recovery, so it reduces expenses.",
             "If it is ordinary income, revenues and expenses would both rise by this amount."),
            boards("1981", " Some of CreateTO's part is recovered from the City's own capital projects.", " The part paid from capital, counted as a transfer, would lower the surplus."),
            investment("6069", "Trns-Local Bds & Agc"),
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
            from_current("Legal Services receives all of it. On the paying side, the only row is the Toronto Police Service Board's, {to_police} (row 14046). The file doesn't show who pays the rest."),
            RESERVES_FOR_COSTS,
            DEVELOPMENT_CHARGES,
            planning_act_item(),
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
            3: [CHANGE_FAIR_RENT, CHANGE_BOARDS, CHANGE_CURRENT, CHANGE_RULES_SHEET, CHANGE_PLANNING, CHANGE_TERMS, CHANGE_GOOGLE,
                "A new note on the fees in the corporate accounts says why they can't be explained as parking tag revenue.", CHANGE_TO_CAPITAL] + WORDING_ONLY,
            4: CHANGE_LEVIES,
            5: audit_fixes(LEVIES_TO_CAPITAL + CURRENT_TO_CAPITAL, investment=True) + [
                "On Open items, new notes cover the dividend that is probably from Toronto Hydro, and how our estimate of debt interest came out the year before."],
        },
    },
    # ------------------------------------------------------------------------------ 2025
    "2025": {
        "reviewed": "Separate AI reviews checked the figures and our changes against the City's file. " + last_review(3),
        "renamed": {3: SPECIAL_LEVIES_NAMES},
        "figures": {
            **VACANCY, **CURRENT_FIGURES, **INVESTMENT_FIGURES,
            "createto": ("millions", {"row": "2089", "item": "Cont - Local Boards"}, -1),
            "to_police": ("millions", {"row": "15956", "item": "Cont To Current"}, 1),
            "capital_costs": ("millions", {"rule": "C20"}, -1),
            "other_recoveries": ("millions", {"row": "7082", "item": "Other Recoveries"}, 1),
            "row_118": ("millions", {"row": "118", "item": "Cont From Res Fund"}, -1),
            "reserve_paid": ("millions", {"row": "20142", "item": "Cont To Res Fnds"}, 1),
            "unexplained_draw": ("millions", {"row": "7068", "line": "Contributions from reserves"}, -1),
            "housing_pair": ("millions", {"row": "5598", "item": "Cont Frm Plan Act Rf"}, 1),
            "higher_surplus": ("debt_at", 40, 1),
            "share_40": ("typed", "40%", "2024 financial report, PDF p. 60"),
            "principal_report": ("typed", "$552M", "2025 financial report, PDF p. 12"),
            "repair_fund": ("typed", "$45.6M", "budget book, PDF p. 60"),
            "planning_act_book": ("typed", "$0.2M", "budget book, PDF p. 60"),
            "tchc_budget": ("typed", "$656.3M", "budget book, PDF p. 172"),
        },
        "named_rows": {"118": "Cont From Res Fund", "2089": "Cont - Local Boards", "5557": "Grants", "5598": "Cont Frm Plan Act Rf", "7067": "Trns-Local Bds & Agc", "7068": "Cont From Res Fund", "7080": "Investment Income", "7072": "Fees, Svc Charges", "15956": "Cont To Current", "20142": "Cont To Res Fnds"},
        "revenue": {},
        "expense": {
            "Direct service costs": "Salaries, benefits, materials and equipment, plus insurance, rentals, phones, training, travel and the property tax the City pays. "
                                    "Less {capital_costs} of staff and other costs charged to capital projects.",
        },
        "internal_charges": CURRENT_LINE.replace("charges and recoveries cancel.", "charges and recoveries cancel, apart from rounding in the City's file."),
        "extra_transfers": [INVESTMENT_LINE],
        "steps": [CURRENT_STEP, INVESTMENT_STEP,
                  ("Costs charged to capital projects", ["C20"],
                   "The capital budget pays back staff and other costs spent on capital projects. Shown as a reduction in cost, not as revenue."),
                  ("Corporate costs and revenues listed on the opposite side", ["C14", "C15", "C16", "C22"],
                   "For example, the costs of collecting a tax now reduce that tax revenue.")],
        "not_steps": {"C40"},
        "steps_footnote": "{other_recoveries} of \"Other Recoveries\" (rule C40) isn't a step. The City lists it under revenues, and we keep it there.",
        "rule_names": {
            **CURRENT_NAME,
            "E02": "Recoveries, supplier discounts, and fees and sundry revenue listed among corporate expenses",
            "E11": "Less: staff and other costs charged to capital projects",
            "R24": "Less: \"Other Recoveries\" in the corporate accounts, not explained in the file",
        },
        "change_rules": {
            **current_rules("Cont From Current", "Cont To Current"), **INVESTMENT_RULE,
            "C16": BUDGET_BOOK_FEES, "C20": CAPITAL_PAYS_BACK, "C22": CORPORATE_SUNDRY,
            "C40": ("A corporate row labelled \"Other Recoveries\" that lowers revenue",
                    "The City lists it under revenues, with the sign of an expense. The files don't say what it is for. We left it where the City put it, which is our judgement."),
        },
        "group_reasons": {
            **CURRENT_REASONS,
            "E01": CURRENT_REASONS["E01"].replace("the two sides cancel.", "the two sides cancel, apart from rounding in the City's file."),
            "E02": UNCERTAIN_OFFSETS, "E08": PURCHASED, "E11": REPAYS_STAFF,
            "R24": "The files don't say what this row is for (C40). It has its own rule so that the question stays visible.",
        },
        "open_items": [
            ("Estimates", None, None, None),
            ("Interest share of debt charges", ({"line": "Debt interest"}, 1),
             "The City's file has one line for debt charges. We count {interest_share} as interest, because the City's 2025 financial report takes {principal_report} of principal out of the approved budget (PDF p. 12).",
             "The payment schedule in the 2024 financial report suggests {share_40} (PDF p. 60). The operating surplus would be {higher_surplus} higher."),
            ("Where the provincial gas tax is", ({"group_rule": "R08"}, -1),
             "We count it as provincial support, which is our correction to the City's record. No 2025 row names it. We took it from row 7068, a reserve draw. The amount is in the budget book (PDF p. 107).",
             "If it is in another reserve draw, the totals would be the same. Counted as a transfer, revenues and the surplus would be lower by this amount."),
            ("Who pays, or what it's for", None, None, None),
            LABELLED_OTHER,
            ("Revenue with no named payer", ({"item": ("Sundry Revenue", "Contrib - Other", "Cont-Others", "Others"), "type": "revenue"}, -1),
             "We count it as outside revenue. The labels are only \"Sundry Revenue\", \"Contrib - Other\", \"Cont-Others\" or \"Others\". Includes the next item.",
             "The surplus would be lower by any part that came from City reserves. " + EVEN_BOTH),
            ("Transportation Services contribution", ({"row": "20173", "item": "Contrib - Other"}, -1),
             "We count it as outside revenue. The same activity puts {reserve_paid} into a reserve (row 20142), so it may be outside money on its way there, perhaps street furniture income. No 2025 document says so.",
             "If it came from a City reserve, the surplus would be lower by this amount. If another City program paid it, revenues and expenses would fall equally."),
            corporate_fees("7072", FEES_NOT_TAGS.format(page="budget book, PDF p. 107")),
            hydro_dividend(60.0, "7080", "The budget book lists dividend income of this amount (PDF p. 107), and Hydro paid the City the same amount for 2025 (2025 financial report, PDF p. 81)."),
            money_drawn("Most of the labels say only \"Reserves\" or \"Res Fund\". No document that we found says which funds {unexplained_draw} of the largest draw comes from (row 7068). "
                        "In one draw of {row_118} (row 118), {repair_fund} seems to come from the State of Good Repair fund, which holds mostly City money (budget book, PDF p. 60)."),
            ("\"Other Recoveries\" in the corporate accounts", ({"row": "7082", "item": "Other Recoveries"}, 1),
             "One row that lowers revenue, where the City lists it. The file doesn't explain it. The budget book's total agrees only if it is subtracted (PDF p. 107).",
             "If it is really a cost, revenues and expenses would both rise by this amount. The surplus wouldn't change."),
            ("Revenue listed among corporate expenses", ({"row": ("7045", "7047"), "item": ("Fees, Svc Charges", "Sundry Revenue")}, -1),
             "Two rows that we use to lower expenses, because the City lists them inside its corporate expenses. The file doesn't say what they are for.",
             "If they are ordinary revenue, revenues and expenses would both rise by this amount."),
            ("Exhibition Place recoveries", ({"row": "3862", "item": "Other Recoveries"}, -1),
             "The City labels it a recovery, so it reduces expenses.",
             "If it is ordinary income, revenues and expenses would both rise by this amount."),
            boards("2089"),
            investment("7067", "Trns-Local Bds & Agc"),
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
            from_current("Legal Services receives all of it. On the paying side, the only row with an amount is the Toronto Police Service Board's, {to_police} (row 15956). The file doesn't show who pays the rest."),
            RESERVES_FOR_COSTS,
            DEVELOPMENT_CHARGES,
            planning_act_item(" The budget book shows only {planning_act_book} leaving these funds (PDF p. 60), and we can't explain the difference."),
            HOTEL_RENT,
            tax_grants("7037"),
            ("Property tax the City may pay itself", (PROPERTY_TAX_PAID, 1),
             "City programs budget this for property tax and payments in lieu of it. We left it in.",
             "The part that comes back to the City would come out of both revenues and expenses."),
            ("Toronto Community Housing", (327.5, None),
             "The City's file covers only the City's support, not the housing corporation's full {tchc_budget} budget (budget book, PDF p. 172). No row names it.",
             "Including the whole corporation would raise both revenues and expenses."),
        ],
        "typed_note": "The figures in blue were typed in from the budget book. The others are calculated from the Rows sheet.",
        "changes": {1: ["The first version for this year."],
                    2: [CHANGE_FAIR_RENT, CHANGE_BOARDS, CHANGE_CURRENT, CHANGE_RULES_SHEET, CHANGE_PLANNING, CHANGE_TERMS, CHANGE_GOOGLE,
                        "A new note on the fees in the corporate accounts says why they can't be explained as parking tag revenue.", CHANGE_TO_CAPITAL] + WORDING_ONLY,
                    3: CHANGE_LEVIES,
                    4: audit_fixes(LEVIES_TO_CAPITAL + CURRENT_TO_CAPITAL, investment=True, own=[
                        "Two Housing Secretariat rows of {housing_pair} used to cancel each other in the surplus (rows 5557 and 5598). One is a negative grant and the other is Planning Act money, "
                        "so they are now on different sides of the surplus. It is {housing_pair} higher than it would be without them."]) + [
                        "Rule C40 is the new number of the rule for \"Other Recoveries\", which was C21, and R24 is its grouping rule, which was R21. The same numbers meant something else in 2024.",
                        "On Open items, new notes cover the dividend that is probably from Toronto Hydro, and the part of the largest draw on reserves that no document explains."]},
    },
    # ------------------------------------------------------------------------------ 2024
    "2024": {
        "reviewed": "Separate AI reviews checked the figures and our changes against the City's file, and then a draft of revision 1 of this spreadsheet. " + last_review(3),
        "renamed": {3: SPECIAL_LEVIES_NAMES},
        "figures": {
            **VACANCY, **CURRENT_FIGURES,
            "createto": ("millions", {"row": "1890", "item": "Cont - Local Boards"}, -1),
            "to_police": ("millions", {"row": "14243", "item": "Cont To Current"}, 1),
            "from_current_cx": ("millions", {"row": "1911", "item": "Cont From Current"}, -1),
            "tag_fees": ("typed", "$20.2M", "the book's parking tag revenue less the fines in row 5213, budget book, PDF p. 109"),
            "fees_rest": ("less", {"row": "5227", "item": "Fees, Svc Charges"}, -1, "tag_fees"),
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
            "hydro_paid": ("typed", "$84M", "2024 financial report, PDF p. 83"),
            "studies": ("typed", "$0.8M", "Appendix 3 to the staff budget report, on corporate reserve draws, PDF p. 1"),
            "tchc_budget": ("typed", "$750M", "budget book, PDF p. 129"),
            "housing_secretariat": ("millions", {"program": "Housing Secretariat", "city_side": "Revenues"}, -1),
        },
        "named_rows": {"5209": "Cont From Res Fund", "5189": "Cont From Res Fund", "18149": "Cont To Res Fnds", "2099": "Cont Frm Plan Act Rf",
                       "1890": "Cont - Local Boards", "1911": "Cont From Current", "5213": "Fines", "5215": "Investment Income", "5227": "Fees, Svc Charges", "14243": "Cont To Current"},
        "revenue": {
            "Federal support": "Federal subsidies, of which {child_care} is for child care, plus {refugees} that we think is federal money for sheltering refugee claimants. "
                               "The City's file doesn't say who pays it.",
            "All other revenue": "Investment income, fines, hotel and vacant home taxes, payments in lieu of tax, "
                                 "{dividend} that we think is a dividend from CreateTO, and smaller items.",
        },
        "expense": {
            "Direct service costs": "Salaries, benefits, materials and equipment, plus insurance, rentals, phones, training, travel, {financial} of general financial expenses and the property tax the City pays. "
                                    "Less {capital_costs} of costs charged to capital projects.",
            "Outsourcing": "Services bought from others. Child care is the largest part. Includes {hotels} of hotel rent and per diems and {shelter_rentals} of shelter rentals, for people who need housing, "
                           "and {other_expenses} that the City labels only \"Other Expenses\".",
        },
        "internal_charges": CURRENT_LINE,
        "steps": [CURRENT_STEP,
                  ("Costs charged to capital projects", ["C20"],
                   "The capital budget pays back staff and other costs spent on capital projects. Shown as a reduction in cost, not as revenue."),
                  ("Corporate costs and revenues listed on the opposite side", ["C14", "C15", "C16", "C22"],
                   "For example, the costs of collecting a tax now reduce that tax revenue.")],
        "not_steps": {"C21"},
        "steps_footnote": "{refugees} of \"Other Recoveries\" (rule C21) isn't a step. The City lists it under revenues, and we keep it there.",
        "rule_names": {
            **CURRENT_NAME,
            "E02": "Recoveries, supplier discounts, and fees and sundry revenue listed among corporate expenses",
            "E11": "Less: staff and other costs charged to capital projects",
            "E12": "Property rented for emergency shelter, which we think is mostly hotel rooms",
            "E13": "General financial expenses, mostly the TTC's",
            "R21": "Money that we think is federal support for sheltering refugee claimants (the City labels this row \"Other Recoveries\")",
        },
        "change_rules": {
            **current_rules("Cont From Current", "Cont To Current"),
            "C07": UNEXPLAINED_RECOVERY, "C16": BUDGET_BOOK_FEES, "C20": CAPITAL_PAYS_BACK, "C22": CORPORATE_SUNDRY,
            "C21": ("Federal money that the City expected for sheltering refugee claimants, as we read it",
                    "The City labels the row \"Other Recoveries\" and doesn't name the payer. Counting it as outside revenue is our judgement, based on an inference from the budget book and variance reports."),
        },
        "group_reasons": {
            **CURRENT_REASONS,
            "E02": UNCERTAIN_OFFSETS, "E08": PURCHASED, "E11": REPAYS_STAFF, "E12": SHELTER_RENTALS, "E13": FINANCIAL_EXPENSES,
            "R21": "We think that the federal government pays this (C21). That is a judgement, based on an inference: the City's file doesn't name the payer.",
        },
        "open_items": [
            ("Estimates", None, None, None),
            ("Interest share of debt charges", ({"line": "Debt interest"}, 1),
             "The City's file has one line for debt charges. We count {interest_share} as interest, because the City's 2024 financial report takes {principal_report} of principal out of the approved budget (PDF p. 12).",
             "For each percentage point less interest, the operating surplus would be about {one_point} higher."),
            ("Where the provincial gas tax is", ({"group_rule": "R08"}, -1),
             "We count it as provincial support, which is our correction to the City's record. No 2024 row names it. We took it from row 5209, a reserve draw. The amount is in the budget book (PDF p. 109). The other {gas_tax_rest} in that row stays a reserve draw.",
             "If it is in another reserve draw, the totals would be the same. Counted as a transfer, revenues and the surplus would be lower by this amount."),
            ("Who pays, or what it's for", None, None, None),
            ("Federal money for refugee claimants", ({"row": "5218", "item": "Other Recoveries"}, -1),
             "The label is only \"Other Recoveries\", and no document that we found names the row. That it is federal support is our inference: the City expected {refugees_book} of federal money for sheltering refugee claimants (budget book, PDF p. 103). The other {refugees_rest} may come from somewhere else.",
             "As other revenue, it would only move between revenue groups. As a recovery that lowers expenses, revenues and expenses would both be lower by this amount. The surplus wouldn't change."),
            LABELLED_OTHER,
            corporate_fees("5227", "We think that about {tag_fees} of it is from parking tags, because that is what the budget book's parking tag revenue leaves after the fines in row 5213 (PDF p. 109). "
                           "The files don't explain the other {fees_rest}."),
            ("Revenue with no named payer", ({"item": ("Sundry Revenue", "Contrib - Other", "Cont-Others", "Others"), "type": "revenue"}, -1),
             "We count it as outside revenue. The labels are only \"Sundry Revenue\", \"Contrib - Other\", \"Cont-Others\" or \"Others\". Includes the next two items.",
             "The surplus would be lower by any part that came from City reserves. " + EVEN_BOTH),
            ("Transportation Services contribution", ({"row": "18198", "item": "Contrib - Other"}, -1),
             "We count it as outside revenue. The same activity puts {reserve_paid} into a reserve (row 18149), so it may be outside money on its way there, perhaps street furniture income. No document that we found names the row.",
             "If it came from a City reserve, the surplus would be lower by this amount. If another City program paid it, revenues and expenses would fall equally."),
            ("CreateTO dividend", ({"row": "5216", "item": "Contrib - Other"}, -1),
             "We count it as outside revenue, because no row in the City's file pays it. The label is only \"Contrib - Other\". We think it is the one-time dividend in Council's budget decision, which is the same amount (agenda item 2024.MPB15.1, PDF p. 24 of our copy).",
             "The dividend seems to come from Build Toronto, which the City owns. Counted as money moved inside the City, revenues and the surplus would both be lower by this amount."),
            hydro_dividend(80.0, "5215", "The budget book lists dividend income of this amount (PDF p. 109), and Hydro paid the City {hydro_paid} in 2024 (2024 financial report, PDF p. 83)."),
            money_drawn("Most of the labels say only \"Reserves\" or \"Res Fund\". In one draw (row 5189), {studies} is probably development charges (staff's list of corporate reserve draws, PDF p. 1)."),
            ("Recoveries and revenue listed among corporate expenses", ({"row": ("5191", "5192", "5194"), "item": ("Other Recoveries", "Sundry Revenue", "Fees, Svc Charges")}, -1),
             "Three rows that we use to lower expenses, because the City lists them inside its corporate expenses. The largest, {corporate_recovery}, is labelled \"Other Recoveries\". The file doesn't say what they are for, or what they recover.",
             "If they are ordinary revenue, revenues and expenses would both rise by this amount. The surplus wouldn't change."),
            ("Exhibition Place recoveries", ({"row": "3418", "item": "Other Recoveries"}, -1),
             "The City labels it a recovery, so it reduces expenses.",
             "If it is ordinary income, revenues and expenses would both rise by this amount."),
            boards("1890"),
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
            from_current("Legal Services receives most of it, and Customer Experience {from_current_cx} (row 1911). On the paying side, the only row is the Toronto Police Service Board's, {to_police} (row 14243). "
                         "The file doesn't show who pays the rest."),
            RESERVES_FOR_COSTS,
            DEVELOPMENT_CHARGES,
            planning_act_item(" One row, {planning_row} (row 2099), may have the wrong label: the City's reserve forecast shows that program drawing on the Land Acquisition fund instead (PDF p. 26)."),
            tax_grants("5163"),
            ("Property tax the City may pay itself", (PROPERTY_TAX_PAID, 1),
             "City programs budget this for property tax and payments in lieu of it. We left it in.",
             "The part that comes back to the City would come out of both revenues and expenses."),
        ],
        "typed_note": "The figure in blue was typed in from the budget book. The others are calculated from the Rows sheet. Amounts in the text that come from a City document give its page.",
        "changes": {1: ["The first version for this year."],
                    2: [CHANGE_FAIR_RENT, CHANGE_BOARDS, CHANGE_CURRENT, CHANGE_RULES_SHEET, CHANGE_PLANNING, CHANGE_TERMS, CHANGE_GOOGLE, CHANGE_REVIEW,
                        "A new note on the fees in the corporate accounts says that most of them are probably parking tag revenue.", CHANGE_TO_CAPITAL,
                        WORDING_ONLY[5], WORDING_ONLY[6]],
                    3: CHANGE_LEVIES,
                    4: audit_fixes(LEVIES_TO_CAPITAL + CURRENT_TO_CAPITAL) + ["On Open items, a new note covers the dividend that is probably from Toronto Hydro."]},
    },
    # ------------------------------------------------------------------------------ 2023
    "2023": {
        "reviewed": "A separate AI review checked the figures and our changes against the City's file, before revision 1 of this spreadsheet was made. " + last_review(3),
        "renamed": {3: SPECIAL_LEVIES_NAMES},
        "figures": {
            **CURRENT_FIGURES,
            "hotels": ("millions", HOTELS_2023, 1),
            "createto": ("millions", {"row": "2111", "item": "Contributions-Local Boards"}, -1),
            "to_police": ("millions", {"row": "15967", "item": "Contribution To Current"}, 1),
            "tag_fees": ("typed", "$18.9M", "the book's parking tag revenue less the fines in row 5782, budget book, PDF p. 103"),
            "fees_rest": ("less", {"row": "5781", "item": "Fees, Service Charges"}, -1, "tag_fees"),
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
            "hydro_paid": ("typed", "$98M", "2023 financial report, PDF p. 80"),
            "studies": ("typed", "$0.3M", "Appendix 3 to the staff budget report, on corporate reserve draws, PDF p. 1"),
            "casino": ("typed", "$34.9M", "budget book, PDF p. 103"),
            "tchc_yearly": ("typed", "$272.8M", "budget book, PDF p. 100"),
            "tchc_first": ("typed", "$23.027M", "agenda item 2023.MPB4.1, PDF p. 7 of our copy"),
            "tchc_second": ("typed", "$10.754M", "agenda item 2023.MPB4.1, PDF p. 7 of our copy"),
        },
        "named_rows": {"2111": "Contributions-Local Boards", "2990": "Contribution From Planning Act Rf", "3597": "Miscellaneous", "5754": "Contributions From Reserve Funds",
                       "5780": "Contributions From Reserve Funds", "5781": "Fees, Service Charges", "5782": "Fines", "5787": "Investment Income", "5794": "Provincial Grants & Subsidies",
                       "15967": "Contribution To Current", "19646": "Contrib.To Reserve Funds"},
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
            "Provincial support": "Provincial subsidies, plus {gas_tax} of gas tax that the City shows as a reserve draw. Counting the gas tax here is our correction to the City's record. Leaves out the expected COVID-19 support, on the next line.",
            "Federal support": "Federal subsidies. {child_care} is for Children's Services.",
        },
        "expense": {
            "Direct service costs": "Salaries, benefits, materials and equipment, plus insurance, rentals, phones, training, travel, {financial} of general financial expenses and the property tax the City pays. "
                                    "Less {capital_costs} of costs charged to capital projects.",
            "Outsourcing": "Services bought from others. Child care is the largest part. Includes {hotels} of hotel rent and per diems and {shelter_rentals} of shelter rentals, for people who need housing, "
                           "and {other_expenses} that the City labels only \"Other Expenses\".",
        },
        "internal_charges": CURRENT_LINE,
        "steps": [CURRENT_STEP,
                  ("Costs charged to capital projects", ["C20"],
                   "The capital budget pays back staff and other costs spent on capital projects. Shown as a reduction in cost, not as revenue."),
                  ("Corporate costs and revenues listed on the opposite side", ["C14", "C15", "C16", "C22"],
                   "For example, the costs of collecting a tax now reduce that tax revenue.")],
        "not_steps": {"C23"},
        "steps_footnote": "The expected COVID-19 support ({covid}, rule C23) isn't a step. The City lists it under revenues, and we keep it there. "
                          "The total in the City's budget book is lower than the City's revenues here. It leaves out special property tax levies ({levies}) and the Toronto Atmospheric Fund ({atmospheric}), "
                          "which explain the whole difference (budget book, PDF pp. 99, 106, 134 and 136).",
        "rule_names": {
            **CURRENT_NAME,
            "E02": "Recoveries, supplier discounts, and fees and sundry revenue listed among corporate expenses",
            "E11": "Less: staff and other costs charged to capital projects",
            "E12": "Property rented for emergency shelter, which we think is mostly hotel rooms",
            "E13": "General financial expenses, mostly the TTC's",
            "R22": "Expected federal and provincial COVID-19 support, which wasn't certain (the City labels this row \"Provincial Grants & Subsidies\")",
        },
        "change_rules": {
            **CHILDCARE_CAPITAL, **current_rules("Contribution From Current", "Contribution To Current"),
            "C07": UNEXPLAINED_RECOVERY, "C08": PROVINCE_RECOVERIES, "C16": BUDGET_BOOK_FEES, "C20": CAPITAL_PAYS_BACK, "C22": CORPORATE_SUNDRY, "C23": COVID_EXPECTED,
            "J03": PARKING_INFERENCE, "J05": GAS_TAX_NAMED,
        },
        "group_reasons": {
            **CURRENT_REASONS,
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
             "We count it as provincial support, which is our correction to the City's record. No 2023 row names it. We took it from row 5780, a reserve draw. The City's list of corporate reserve draws names the gas tax and accounts for the whole row (Appendix 3 to the staff budget report, PDF p. 1). The other {gas_tax_rest} in that row stays a reserve draw.",
             "Counted as money drawn from reserves, revenues and the surplus would both be lower by this amount."),
            ("Parking Authority's surplus after its dividend", ({"rule": "J03", "line": "To capital"}, 1),
             "We count it as going to capital projects. The notes in the 2023 budget book don't say where it goes. The City's 2024 budget book says so for that year (PDF p. 105).",
             "Another use inside the City wouldn't change the surplus."),
            ("Who pays, or what it's for", None, None, None),
            LABELLED_OTHER,
            ("Corporate salaries", ({"row": "5725", "item": "Full Time - Regular Pay Sap"}, 1),
             "One row in the City's corporate expenses, not in any program. We count it with salaries. The pay of the parking enforcement unit is probably part of it. The City's file doesn't say what the rest is for.",
             "If part of it is for something else, it would move between expense groups. Total expenses wouldn't change."),
            corporate_fees("5781", "We think that about {tag_fees} of it is from parking tags, because that is what the budget book's parking tag revenue leaves after the fines in row 5782 (PDF p. 103). "
                           "The files don't explain the other {fees_rest}.", "Fees, Service Charges"),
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
             "We count it as outside revenue, as the City lists it. The same service has an expense of exactly the same amount (row 3597). No document that we found explains the pair, so we left both rows as they are.",
             "If it is the City's own money, revenues and expenses would both be lower by this amount. The surplus wouldn't change."),
            ("Exhibition Place recoveries", ({"row": "3631", "item": "Other Recoveries"}, -1),
             "The City labels it a recovery, so it reduces expenses.",
             "If it is ordinary income, revenues and expenses would both rise by this amount."),
            ("Provincial money for nurses in schools", ({"row": "16719", "item": "Recoveries From Province"}, -1),
             "One row in Toronto Public Health. The City labels it a recovery, so it reduces expenses. It pays for a COVID-19 program (the program's budget notes, PDF pp. 6 and 18).",
             "Counted as a subsidy, provincial support and expenses would both rise by this amount. The surplus wouldn't change."),
            ("Recoveries and revenue listed among corporate expenses", ({"row": ("5756", "5759", "5760"), "item": ("Fees, Service Charges", "Other Recoveries", "Sundry Revenue")}, -1),
             "Three rows that we use to lower expenses, because the City lists them inside its corporate expenses. The largest, {corporate_recovery}, is labelled \"Other Recoveries\". The file doesn't say what they are for, or what they recover.",
             "If they are ordinary revenue, revenues and expenses would both rise by this amount. The surplus wouldn't change."),
            hydro_dividend(95.4, "5787", "The budget book lists dividend income of this amount (PDF p. 103), and Hydro paid the City {hydro_paid} in 2023 (2023 financial report, PDF p. 80)."),
            ("The largest draw on reserves", ({"row": "5754", "item": "Contributions From Reserve Funds"}, -1),
             "We count it as a transfer, like the other draws (row 5754). The City's list of corporate reserve draws shows that it is mostly for insurance, employee benefits and sick leave. {studies} of it is development charges (Appendix 3 to the staff budget report, PDF p. 1).",
             "Counting the development charges as revenue would raise revenues and the surplus by {studies}."),
            money_drawn("The labels say only \"Reserves\" or \"Reserve Funds\", apart from development charges and Planning Act money. Includes the item above. Some of the rest probably comes from restricted funds, but no row names one."),
            boards("2111"),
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
            from_current("Legal Services receives all of it. On the paying side, the only row with an amount is the Toronto Police Service Board's, {to_police} (row 15967). The file doesn't show who pays the rest."),
            RESERVES_FOR_COSTS,
            (DEVELOPMENT_CHARGES[0], ({"rule": "C17"}, -1), *DEVELOPMENT_CHARGES[2:]),
            planning_act_item(" One row, {planning_row} (row 2990), may have the wrong label: the City's reserve forecast shows that program drawing on the Land Acquisition fund instead (PDF p. 22)."),
            tax_grants("5749", "Tax Increment Equivalent Grant"),
            ("Property tax the City may pay itself", (PROPERTY_TAX_PAID, 1),
             "City programs budget this for property tax and payments in lieu of it. We left it in.",
             "The part that comes back to the City would come out of both revenues and expenses."),
        ],
        "typed_note": "The figure in blue was typed in from the budget book. The others are calculated from the Rows sheet. Amounts in the text that come from a City document give its page.",
        "changes": {1: ["The first version for this year."],
                    2: [CHANGE_FAIR_RENT, CHANGE_GRANT_ITEM, CHANGE_BOARDS, CHANGE_CURRENT, CHANGE_RULES_SHEET, CHANGE_PLANNING, CHANGE_TERMS, CHANGE_GOOGLE, CHANGE_REVIEW,
                        "A new note on the fees in the corporate accounts says that most of them are probably parking tag revenue.",
                        "The note on the larger pair of Exhibition Place rows says that no document explains it.", CHANGE_TO_CAPITAL,
                        WORDING_ONLY[5], WORDING_ONLY[6]],
                    3: CHANGE_LEVIES,
                    4: audit_fixes(LEVIES_TO_CAPITAL + CHILDCARE_TO_CAPITAL) + ["On Open items, a new note covers the dividend that is probably from Toronto Hydro."]},
    },
    # ------------------------------------------------------------------------------ 2022
    "2022": {
        "reviewed": "A separate AI review checked the figures and our changes against the City's file, before revision 1 of this spreadsheet was made. " + last_review(3),
        "renamed": {3: SPECIAL_LEVIES_NAMES},
        "figures": {
            **CURRENT_FIGURES,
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
            "draws_unmatched": ("without", {"rule": "C01"}, {"row": ("18696", "18256", "18697", "18705"), "rule": "C01"}, -1),
            "reserve_paid": ("millions", {"row": "17838", "item": "Contrib.To Reserve Funds"}, 1),
            "createto": ("millions", {"row": "18422", "item": "Contributions-Local Boards"}, -1),
            "ccf_current": ("millions", {"row": "18255", "item": "Contribution From Current"}, -1),
            "to_police": ("millions", {"row": "14341", "item": "Contribution To Current"}, 1),
            "tag_fees": ("typed", "$16.7M", "the parking tag revenue in Briefing Note 5 less the fines in row 18707, Briefing Note 5, PDF p. 2"),
            "fees_rest": ("less", {"row": "18706", "item": "Fees, Service Charges"}, -1, "tag_fees"),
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
        "named_rows": {"203": "Debt Charges", "1370": "Contribution To Current", "2088": "Debt Charges - Principal", "3313": "Miscellaneous",
                       "14341": "Contribution To Current", "17838": "Contrib.To Reserve Funds", "18255": "Contribution From Current",
                       "18422": "Contributions-Local Boards", "18696": "Contributions From Reserve Funds",
                       "18705": "Contributions From Reserve Funds", "18706": "Fees, Service Charges", "18707": "Fines", "18712": "Investment Income", "18719": "Provincial Grants & Subsidies"},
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
            "Provincial support": "Provincial subsidies, plus {gas_tax} of gas tax that the City shows as a reserve draw. Counting the gas tax here is our correction to the City's record. Leaves out the expected COVID-19 support, on the next line.",
            "Federal support": "Federal subsidies, mostly for housing, shelter and child care.",
            "All other revenue": "Investment income, fines, payments in lieu of tax, the sign tax and smaller items. "
                                 "The hotel tax comes to zero here, because the City passes all of it on.",
        },
        "expense": {
            "Direct service costs": "Salaries, benefits, materials and equipment, plus insurance, rentals, phones, training, travel, {financial} of general financial expenses and the property tax the City pays. "
                                    "Less {capital_costs} of costs charged to capital projects.",
            "Outsourcing": "Services bought from others. Child care is the largest part. Includes {hotels} of hotel rent and per diems and {shelter_rentals} of shelter rentals, for people who need housing, "
                           "and {other_expenses} that the City labels only \"Other Expenses\". No document that we found explains one corporate row of {corporate_services}.",
        },
        "internal_charges": CURRENT_LINE,
        "transfers": {
            "Debt principal": "Repayment of borrowing. An estimate: {principal_share} of the City's row labelled 'Debt Charges'. Also {principal_row} in one row that the City labels as principal.",
        },
        "steps": [CURRENT_STEP,
                  ("Debt principal in a row of its own", ["C24"],
                   "One small row outside the City's main line for debt charges (row 2088). The City labels it as principal. The file doesn't say what debt it repays."),
                  ("Loan repayments from the City's agencies", ["C25"],
                   "The City's label calls this row a recovery, so it is shown as a reduction in cost. That the payers are the City's own agencies is an inference."),
                  ("Costs charged to capital projects", ["C20"],
                   "The capital budget pays back staff and other costs spent on capital projects. Shown as a reduction in cost, not as revenue."),
                  ("Corporate costs and revenues listed on the opposite side", ["C14", "C15", "C16", "C22"],
                   "For example, the costs of collecting a tax now reduce that tax revenue.")],
        "not_steps": {"C23"},
        "steps_footnote": "The expected COVID-19 support ({covid}, rule C23) isn't a step. The City lists it under revenues, and we keep it there. "
                          "The totals in the City's budget book are lower than the City's totals here. They leave out special property tax levies ({levies}) and the Toronto Atmospheric Fund ({atmospheric}), "
                          "which explain the whole difference (budget book, PDF pp. 99, 101, 103 and 744).",
        "rule_names": {
            **CURRENT_NAME,
            "E02": "Recoveries, supplier discounts, and fees and sundry revenue listed among corporate expenses",
            "E11": "Less: staff and other costs charged to capital projects",
            "E12": "Property rented for emergency shelter, which we think is mostly hotel rooms",
            "E13": "General financial expenses, mostly the TTC's",
            "R01": "Other taxes (the City labels this row \"Tax Levy\")",
            "R04": "Less: hotel tax passed on, which is all of it",
            "R22": "Expected federal and provincial COVID-19 support, which wasn't certain (the City labels this row \"Provincial Grants & Subsidies\")",
        },
        "change_rules": {
            **CHILDCARE_CAPITAL,
            "C07": ("Rows labelled \"Other Recoveries\"",
                    "The City's label calls them recoveries, so they lower expenses. The file doesn't say who pays. Two corporate rows are unexplained, so using them to lower expenses is our judgement (see Open items)."),
            "C08": PROVINCE_RECOVERIES,
            **current_rules("Contribution From Current", "Contribution To Current"),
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
            **CURRENT_REASONS,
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
             "We count it as provincial support, which is our correction to the City's record. No 2022 row names it. We took it from row 18705, a reserve draw. The City's list of corporate reserve draws has exactly this amount (Appendix 3 to the staff budget report, PDF p. 1), and the budget book has the same amount, rounded (PDF pp. 99 and 103). "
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
            corporate_fees("18706", "We think that about {tag_fees} of it is from parking tags, because that is what the parking tag revenue in the City's briefing note leaves after the fines in row 18707 (Briefing Note 5, PDF p. 2). "
                           "The files don't explain the other {fees_rest}.", "Fees, Service Charges"),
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
             "We count it as outside revenue, as the City lists it. The same service has an expense of exactly the same amount (row 3313). The program's budget notes seem to count it with sundry and other revenues (PDF p. 10). "
             "No document that we found explains the pair, so we left both rows as they are.",
             "If it is the City's own money, revenues and expenses would both be lower by this amount. The surplus wouldn't change."),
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
            hydro_dividend(79.0, "18712", "The budget book lists dividend income of this amount (PDF p. 103), and the City's year-end report explains its dividend income by Toronto Hydro's earnings (Operating Variance Report, PDF p. 57)."),
            ("The largest draw on reserves", ({"row": "18696", "item": "Contributions From Reserve Funds"}, -1),
             "We count it as a transfer, like the other draws (row 18696). The row names no fund. Amounts in the City's list of corporate reserve draws add up to it: insurance, employee benefits, sick leave and workers' compensation (Appendix 3 to the staff budget report, PDF p. 1). "
             "That part of the sick leave money is in another row is an inference.",
             OUTSIDE_FIRST),
            money_drawn(OLD_DRAWS.format(what="the item above")),
            ("Draws on restricted reserve funds", (101.1, None),
             "Eight funds, including Public Realm, Building Code and Tree Canopy, whose names suggest outside or restricted money. The City's reserve forecast shows these draws (PDF pp. 6, 21 and 23 to 26). "
             "We can't match them to rows, because no label names a fund. They should be in the money drawn from reserves, above. The list isn't complete, and the forecast came with the proposed budget.",
             OUTSIDE_FIRST + " The Public Realm fund receives the street furniture money, which we count as revenue."),
            boards("18422"),
            from_current("Capital & Corporate Financing receives {ccf_current} (row 18255), and Legal Services the rest. On the paying side, Corporate Real Estate Management (row 1370) and Parks, Forestry & Recreation "
                         "pay most of it, and the Toronto Police Services Board {to_police} (row 14341). The two sides don't match exactly, so the line Internal charges isn't zero."),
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
            planning_act_item(" Property owners pay it under development agreements (budget book, PDF p. 75)."),
            ("Debt principal in a row of its own", ({"rule": "C24"}, 1),
             "Counted as a transfer, because the City labels it as principal (row 2088). The file doesn't say what debt it repays.",
             "Counted as an expense, the surplus would be lower by this amount."),
            tax_grants("5180", "Tax Increment Equivalent Grant"),
            ("Property tax the City may pay itself", (PROPERTY_TAX_PAID, 1),
             "City programs budget this for property tax and payments in lieu of it. We left it in.",
             "The part that comes back to the City would come out of both revenues and expenses."),
        ],
        "typed_note": "The figures in blue were typed in from the budget book and the City's reserve forecast. The others are calculated from the Rows sheet. Amounts in the text that come from a City document give its page.",
        "changes": {1: ["The first version for this year."],
                    2: [CHANGE_FAIR_RENT, CHANGE_GRANT_ITEM, CHANGE_BOARDS, CHANGE_CURRENT, CHANGE_PLANNING, CHANGE_TERMS, CHANGE_GOOGLE, CHANGE_REVIEW,
                        "A new note on the fees in the corporate accounts says that most of them are probably parking tag revenue.",
                        "The note on the larger pair of Exhibition Place rows says that no document explains it.", CHANGE_TO_CAPITAL, CHANGE_WHY,
                        WORDING_ONLY[5], WORDING_ONLY[6]],
                    3: CHANGE_LEVIES,
                    4: audit_fixes(LEVIES_TO_CAPITAL + CHILDCARE_TO_CAPITAL) + ["On Open items, a new note covers the dividend that is probably from Toronto Hydro."]},
    },
    # ------------------------------------------------------------------------------ 2021
    "2021": {
        "reviewed": "A separate AI review checked the figures and our changes against the City's file, before revision 1 of this spreadsheet was made. " + last_review(3),
        "renamed": {3: SPECIAL_LEVIES_NAMES},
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
            **WATER_WASTE_FIGURES,
            "from_current": ("millions", {"rule": "C27"}, -1),
            "parking_deficit": ("millions", {"rule": "C26"}, -1),
            "draws_unmatched": ("without", {"rule": "C01"}, {"row": ("4948", "212", "4980"), "rule": "C01"}, -1),
            "reserve_paid": ("millions", {"row": "16730", "item": "Cont To Res Fnds"}, 1),
            "createto": ("millions", {"row": "1972", "item": "Cont - Local Boards"}, -1),
            "tag_fees": ("typed", "$15.0M", "the parking tag revenue in Briefing Note 2 less the fines in row 4976, Briefing Note 2, PDF p. 2"),
            "fees_rest": ("less", {"row": "4970", "item": "Fees, Svc Charges"}, -1, "tag_fees"),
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
        "named_rows": {"209": "Debt Charges", "217": "Cont From Current", "1972": "Cont - Local Boards",
                       "4292": "Cont From Current", "4327": "Cont To Current", "4948": "Cont From Res Fund", "4951": "Sundry Revenue", "4960": "Other Expenses",
                       "4969": "Prov Grants/Subs", "4970": "Fees, Svc Charges", "4976": "Fines", "4978": "Investment Income", "4980": "Cont From Res Fund", "4981": "Trans Fr Parking", "10932": "Cont To Res Fnds",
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
            "Provincial support": "Provincial subsidies, plus {gas_tax} of gas tax that the City shows as a reserve draw. Counting the gas tax here is our correction to the City's record. Leaves out the expected COVID-19 support, on the next line.",
            "Federal support": "Federal subsidies. {federal_shelter} is for Shelter, Support & Housing Administration.",
            "All other revenue": "Investment income, fines, payments in lieu of tax, the sign tax, a smaller tax levy and smaller items. "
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
            "To capital": "Operating money used for capital projects, less {from_current} that the same corporate account receives from current (row 217). "
                          "Includes what Toronto Water and Solid Waste set aside ({water_waste}), {levies} from special property tax levies, and what the City calls capital from current. "
                          "The City labels some of it as contributions to reserves.",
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
        "steps": [WATER_WASTE_STEP,
                  ("Parking Authority deficit, covered from earlier earnings", ["C26"], "Money that the Authority earned in earlier years. It isn't new revenue."),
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
        "steps_footnote": "The expected COVID-19 support ({covid}, rule C23) isn't a step. The City lists it under revenues, and we keep it there. "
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
            **CHILDCARE_CAPITAL, **WATER_WASTE_RULES,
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
             "We count it as provincial support, which is our correction to the City's record. No 2021 row names it. We took it from row 4980, a reserve draw. The City's list of corporate reserve draws has exactly this amount (staff report appendices, PDF p. 11), and the budget book has the same amount, rounded (PDF p. 105).",
             "Counted as a transfer, revenues and the surplus would be lower by this amount."),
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
            corporate_fees("4970", "We think that about {tag_fees} of it is from parking tags, because that is what the parking tag revenue in the City's briefing note leaves after the fines in row 4976 (Briefing Note 2, PDF p. 2). "
                           "The files don't explain the other {fees_rest}."),
            ("Revenue with no named payer", ({"item": ("Sundry Revenue", "Contrib - Other", "Cont-Others"), "type": "revenue"}, -1),
             "We count it as outside revenue. The labels are only \"Sundry Revenue\", \"Contrib - Other\" or \"Cont-Others\". Includes the next three items.",
             "The surplus would be lower by any part that came from City reserves. " + EVEN_BOTH),
            ("Street furniture advertising", ({"row": "16738", "item": "Contrib - Other"}, -1),
             "We count it as outside revenue, from advertising on street furniture. The same activity puts {reserve_paid} into reserves (row 16730). Transportation Services' budget notes say that advertising pays for that reserve contribution (PDF p. 10), and give an amount that matches this row (PDF p. 12).",
             "If it were the City's own money, revenues and the surplus would be lower by this amount."),
            ("Sundry revenue in the corporate accounts", ({"row": "4983", "item": "Sundry Revenue"}, -1),
             "We count it as outside revenue. The files don't say what it is.",
             "If it came from a City reserve, the surplus would be lower by this amount. If another City program paid it, revenues and expenses would fall equally."),
            hydro_dividend(88.0, "4978", "The budget book lists dividend income of this amount (PDF p. 105), and the City's year-end report explains its dividend income by Toronto Hydro's earnings (Operating Variance Report, PDF p. 59)."),
            ("Toronto Atmospheric Fund", ({"row": "12803", "item": "Sundry Revenue"}, -1),
             "This is all of the fund's revenue. We count it as outside revenue, but the label doesn't say who pays. The budget book's tables of programs leave the fund out.",
             "If it came from a City reserve, the surplus would be lower by this amount. If another City program paid it, revenues and expenses would fall equally."),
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
             "We count it as a transfer, like the other draws (row 4948). The row names no fund. Amounts in the City's list of corporate reserve draws add up to it: insurance, employee and retiree benefits, sick leave and workers' compensation (staff report appendices, PDF p. 11). "
             "That part of the sick leave money is in another row is an inference.",
             OUTSIDE_FIRST),
            money_drawn(OLD_DRAWS.format(what="the item above")),
            ("Draws on restricted reserve funds", (77.2, None),
             "Eight funds, including Public Realm, Building Code and Tree Canopy, whose names suggest outside or restricted money. The City's reserve forecast shows these draws (PDF pp. 8, 9, 29, 31, 33 and 35 to 37). "
             "We can't match them to rows, because no label names a fund. They should be in the money drawn from reserves, above. The list isn't complete, and the forecast came with the proposed budget.",
             OUTSIDE_FIRST + " The Public Realm fund receives the street furniture money, which we count as revenue."),
            boards("1972"),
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
            water_waste("rows 15428 and 10932", "13 and 35", "399 and 332"),
            ("Costs charged to capital projects", ({"rule": "C20"}, -1),
             "The City lists this money from its capital budget as revenue. We use it to lower direct service costs, as the City does in its 2026 file.",
             "Treated as a transfer from capital, expenses would be higher and the surplus lower by this amount. Left as revenue, revenues and expenses would both be higher."),
            RESERVES_FOR_COSTS,
            DEVELOPMENT_CHARGES,
            planning_act_item(" Property owners pay it under development agreements (budget book, PDF p. 53)."),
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
        "typed_note": "The figures in blue were typed in, from the City's reserve forecast and budget book. The others are calculated from the Rows sheet. Amounts in the text that come from a City document give its page.",
        "changes": {1: ["The first version for this year."],
                    2: [CHANGE_FAIR_RENT, CHANGE_GRANT_ITEM, CHANGE_BOARDS, CHANGE_PLANNING, CHANGE_TERMS, CHANGE_GOOGLE, CHANGE_REVIEW,
                        "A new note on the fees in the corporate accounts says that most of them are probably parking tag revenue.", CHANGE_WHY],
                    3: CHANGE_LEVIES,
                    4: audit_fixes(LEVIES_TO_CAPITAL + WASTE_TO_CAPITAL + CHILDCARE_TO_CAPITAL) + ["On Open items, a new note covers the dividend that is probably from Toronto Hydro."]},
    },
    # ------------------------------------------------------------------------------ 2020
    "2020": {
        "reviewed": "A separate AI review checked the figures and our changes against the City's file, before revision 1 of this spreadsheet was made. " + last_review(3),
        "renamed": {3: SPECIAL_LEVIES_NAMES},
        "figures": {
            "charged": ("millions", ({"category": "Inter-Divisional Charges"}, {"rule": "C29"}), 1),
            "recovered": ("millions", ({"category": "Inter-Divisional Recoveries"}, {"rule": "C28"}), -1),
            "refugee_row": ("millions", {"rule": "C31"}, -1),
            "refugee_request": ("typed", "$76.9M", "budget book, PDF p. 199"),
            "refugee_regional": ("typed", "$6.3M", "budget book, PDF p. 199"),
            "revenue_without": ("less", {"type": "revenue"}, -1, "refugee_request"),
            "surplus_without": ("less", {"type": ("revenue", "expense")}, -1, "refugee_request"),
            "investment_row": ("millions", {"row": "5120", "item": "Investment Income"}, -1),
            "interest_earned": ("typed", "$125.5M", "budget book, PDF p. 106"),
            "dividend": ("typed", "$105.0M", "budget book, PDF p. 106"),
            "revenue_no_dividend": ("less", {"type": "revenue"}, -1, "dividend"),
            "surplus_no_dividend": ("less", {"type": ("revenue", "expense")}, -1, "dividend"),
            "capital_staff": ("millions", {"group_rule": "E11"}, -1),
            "housing_repairs": ("millions", {"rule": "C38"}, -1),
            "shelter_repairs": ("typed", "$78.0M", "approved budget notes for Shelter, Support & Housing Administration, PDF pp. 15 and 27"),
            "atmospheric": ("millions", {"program": "Toronto Atmospheric Fund", "type": "revenue"}, -1),
            "financial": ("millions", {"group_rule": "E13"}, 1),
            "financial_ttc": ("millions", {"group_rule": "E13", "program": TTC}, 1),
            "other_expenses_parking": ("millions", {**OTHER_EXPENSES, "program": "Toronto Parking Authority"}, 1),
            "other_expenses_exhibition": ("millions", {**OTHER_EXPENSES, "program": "Exhibition Place"}, 1),
            "corporate_pay": ("millions", CORPORATE_PAY_2020, 1),
            "sick_pay": ("millions", {"row": "5086", "item": "Sick Pay"}, 1),
            **WATER_WASTE_FIGURES,
            "parking_surplus": ("millions", {"rule": "C30"}, 1),
            "parking_dividend": ("millions", {"item": "(added) Dividend To City"}, 1),
            "parking_kept": ("millions", {"item": "(added) Contribution To Capital"}, 1),
            "from_current": ("millions", {"rule": "C27"}, -1),
            "council_recoveries": ("typed", "$2.773M", "agenda item 2020.EX13.2, PDF pp. 5, 20 and 23 of our copy"),
            "from_current_rest": ("less", {"rule": "C27"}, -1, "council_recoveries"),
            "casino": ("typed", "$27.9M", "budget book, PDF p. 106"),
            "sundry_rest": ("less", {"row": "5129", "item": "Sundry Revenue"}, -1, "casino"),
            "tag_fees": ("typed", "$25.1M", "the book's parking tag revenue less the fines in row 5115, budget book, PDF p. 106"),
            "fees_rest": ("less", {"row": "5114", "item": "Fees, Svc Charges"}, -1, "tag_fees"),
            "draws_unmatched": ("without", {"rule": "C01"}, {"row": ("5091", "218", "5092", "5113"), "rule": "C01"}, -1),
            "createto": ("millions", {"row": "2041", "item": "Cont - Local Boards"}, -1),
            "parking_realty": ("millions", {"row": "14748", "item": "Realty Taxes"}, 1),
            "parking_realty_paid": ("typed", "$22M", "2020 financial report, PDF p. 76"),
            "one_point": ("debt_at", 46, 1),
            "principal_report": ("typed", "$368M", "2020 financial report, PDF p. 95"),
            "sinking_fund": ("typed", "$366.9M", "budget book, PDF p. 100"),
            "principal_paid": ("typed", "$402M", "2020 financial report, PDF p. 81"),
            "higher_share": ("typed", "60.3%", "that principal as a share of the row for debt charges, 2020 financial report, PDF p. 81"),
            "higher_surplus": ("debt_at", 39.7, 1),
        },
        "named_rows": {"214": "Debt Charges", "217": "Cont From Current", "218": "Cont From Res Fund", "2041": "Cont - Local Boards",
                       "4380": "Cont To Current", "5086": "Sick Pay", "5091": "Cont From Res Fund", "5107": "Other Expenses", "5113": "Cont From Res Fund",
                       "5114": "Fees, Svc Charges", "5120": "Investment Income", "5129": "Sundry Revenue", "5133": "Trans Fr Parking", "9770": "Rental Of Prop.",
                       "9800": "Fed Grants/Subs", "10217": "Trans Fr Capital Fnd", "12853": "Cont To Res Fnds", "13973": "Income Credits", "14748": "Realty Taxes",
                       "14758": "Trns-Local Bds & Agc", "14780": "Cont From Current", "15976": "Cont To Res Fnds"},
        "leave_out": {"J01", "J02"},
        "revenue": {
            "Provincial support": "Provincial subsidies, plus {gas_tax} of gas tax that the City shows as a reserve draw, and {housing_repairs} for repairs to social housing that it shows as a transfer from capital. "
                                  "Counting these two here is our correction to the City's record.",
            "Federal support": "Federal subsidies. Includes {refugee_request} for refugees that the City had requested. We found nothing to say that it was confirmed (see Open items).",
            "All other revenue": "Investment income, including a dividend that is probably Toronto Hydro's, fines, payments in lieu of tax, the part of the hotel tax that the City keeps, "
                                 "the sign tax, a smaller tax levy and smaller items.",
        },
        "expense": {
            "Direct service costs": "Salaries, benefits, materials and equipment, plus insurance, rentals, phones, training, travel, {financial} of general financial expenses and the property tax the City pays. "
                                    "Less {capital_staff} of costs charged to capital projects.",
        },
        "internal_charges": "What City divisions charge each other ({charged}), less what they recover ({recovered}). The two sides should cancel, but the divisions plan to recover more than they are charged. "
                            "The gap is in the City's budget, and we didn't adjust it.",
        "transfers": {
            "To capital": "Operating money used for capital projects, less {from_current} that comes back from capital (row 217). "
                          "Includes what Toronto Water and Solid Waste set aside ({water_waste}), {parking_kept} that we think the Parking Authority keeps for its own projects, "
                          "{levies} from special property tax levies, and what the City calls capital from current. The City labels some of it as contributions to reserves.",
        },
        "step_words": {
            "Charges between City divisions": "One division pays another. Counting both sides would count the cost twice. The two sides don't quite cancel, so a small amount stays on the line Internal charges.",
        },
        "steps": [WATER_WASTE_STEP,
                  ("The Parking Authority's surplus, split in two", ["C30", "J03"],
                   "The City lists this surplus as an expense of the Authority. But part of it is paid to the City, and we think that the Authority keeps the rest for capital projects."),
                  ("Contribution from current", ["C27"],
                   "Operating money that Council directs to capital. Here some of it comes back, and the City lists it as revenue. We take it off the amount going to capital projects."),
                  ("Payments between programs, labelled from and to \"current\"", ["C28", "C29"],
                   "They seem to be City programs paying each other, so they are treated like the charges between divisions. That is our judgement."),
                  ("Loan repayments from the City's agencies", ["C25"],
                   "The City's label calls this row a recovery, so it is shown as a reduction in cost. That the payers are the City's own agencies is an inference."),
                  ("Costs charged to capital projects", ["C20"],
                   "The capital budget pays back staff and other costs spent on capital projects. Shown as a reduction in cost, not as revenue."),
                  ("Corporate costs and revenues listed on the opposite side", ["C14", "C15", "C16", "C22"],
                   "For example, the costs of collecting a tax now reduce that tax revenue.")],
        "added": [("The Parking Authority's surplus, split in two", ["J03"])],
        "not_steps": {"C31", "C38"},
        "steps_footnote": "One row of federal support ({refugee_row}, rule C31) and the money for repairs to social housing ({housing_repairs}, rule C38) aren't steps. "
                          "The City lists them under revenues, and we keep them there. "
                          "The totals in the City's budget book are lower than the City's totals here, because they leave out special property tax levies ({levies}) and the Toronto Atmospheric Fund ({atmospheric}). "
                          "Together these explain the whole difference (budget book, PDF pp. 102, 104 and 625).",
        "rule_names": {
            "E02": "Recoveries, supplier discounts, and fees and sundry revenue listed among corporate expenses",
            "E11": "Less: staff and other costs charged to capital projects",
            "E13": "General financial expenses, mostly the TTC's",
            "E14": "Payments between City programs, labelled from and to \"current\"",
            "R01": "Other taxes (the City labels this row \"Tax Levy\")",
            "R23": "Provincial money for repairs to social housing (our correction to the City's record)",
        },
        "change_rules": {
            **CHILDCARE_CAPITAL, **WATER_WASTE_RULES,
            "C07": ("Rows labelled \"Other Recoveries\"",
                    "The City's label calls them recoveries, so they lower expenses. The file doesn't say who pays. Three corporate rows are unexplained, so using them to lower expenses is our judgement (see Open items)."),
            "C08": PROVINCE_RECOVERIES,
            "C14": ("Hotel tax passed on",
                    "The City collects this money and passes it on, so it lowers hotel tax revenue. It is about half of the tax, and the City keeps the rest. The 2020 files don't say who receives it."),
            "C16": BUDGET_BOOK_FEES,
            "C20": CAPITAL_PAYS_BACK,
            "C22": CORPORATE_SUNDRY,
            "C25": ("Loan repayments from the City's agencies",
                    "The City's label calls this row a recovery, so it lowers expenses. That is our judgement. That the payers are the City's own agencies is an inference."),
            "C27": ("Contribution from current, where Capital & Corporate Financing receives it",
                    "The City calls operating money that goes to capital projects \"capital from current\". Council decided to take some of it back, so this row lowers the amount going to capital. "
                    "The row is larger than the amounts in Council's decision. That the rest is the same kind of money is an inference."),
            "C28": ("Payments labelled \"Cont From Current\", on the side that receives the money",
                    "They seem to be City programs paying each other, so this side lowers expenses, like the charges between divisions (C06). That is our judgement. Two of them are like arrangements that the City labelled as inter-divisional in 2019."),
            "C29": ("Payments labelled \"Cont To Current\", on the side that pays",
                    "The other side of C28. The rows stay in expenses, with the charges between divisions."),
            "C30": ("The Parking Authority's surplus",
                    "The City lists it as an expense of the Authority. A surplus isn't a cost, and this money stays with the City or its Authority, so it's a transfer. J03 splits it in two."),
            "C31": ("Federal money for shelters, mostly requested",
                    "No change. We think that this row holds money for refugees that the City had requested from the federal government. We found nothing to say that it was confirmed. It stays in revenue, because Council approved the budget with it. That is our judgement."),
            "C38": ("Provincial money for repairs to social housing, labelled as a transfer from capital",
                    "The City's documents tie the increase in this money to a provincial program, so it counts as provincial support. That is our correction to the City's record. "
                    "No document says outright that this row is provincial money."),
            "J03": ("Added: the Parking Authority's surplus, split in two",
                    "One added row takes out the City's row (C30). Two put it back, as the dividend paid to the City and the rest, so this entry comes to zero. That the rest is for the Authority's capital projects is an inference."),
            "J05": ("Added: provincial gas tax taken out of a reserve draw",
                    "One added row takes out a City row of reserve draws. Two put it back, as {gas_tax} of provincial revenue and a smaller reserve draw, so this entry comes to zero. "
                    "Counting it as revenue is our correction to the City's record. The budget book and the City's reserve forecast both have this amount of gas tax. That it is in this row is an inference."),
        },
        "group_reasons": {
            "E01": "One division's charge is another's recovery, so the two sides should cancel. In 2020 they don't, because the divisions plan to recover more from Toronto Water and Solid Waste than the two are charged. The gap is in the City's budget.",
            "E02": UNCERTAIN_OFFSETS,
            "E08": PURCHASED + " The total is after one negative row that the files don't explain (see Open items).",
            "E09": "The City's own staff, and what supports them. The files don't explain {corporate_pay} of corporate pay and benefits (see Open items).",
            "E11": REPAYS_STAFF, "E13": FINANCIAL_EXPENSES,
            "E14": "They seem to be City programs paying each other, so they go with the other charges between divisions (C28 and C29). That is our judgement.",
            "R01": "The label says \"Tax Levy\", but it isn't the property tax levy. The amount matches the budget book's line for other tax revenues.",
            "R05": "The City files these under Taxation, along with water charges and other taxes. This rule picks out only the property tax rows. "
                   "The smallest one matches a cost in the budget book for tax rebates to charities, so we think that it pays for those. That is an inference.",
            "R09": "Paid by the federal government. The City had requested part of it, and we found nothing to say that it was confirmed (C31).",
            "R23": "The City lists it as a transfer from capital, but its documents point to the province. Counting it as provincial support is our correction to the City's record (C38).",
            "R18": "Money that we count as coming from outside, and that fits no other line. Some payers aren't named in the City's file.",
        },
        "open_items": [
            ("Money that wasn't certain", None, None, None),
            ("Federal money for refugees, requested", (76.9, None),
             "We count it as federal support. The budget book says that the 2020 budget includes a request to the Government of Canada for this amount (PDF p. 199). We found nothing to say that it was confirmed. "
             "We think that it is in row 9800 ({refugee_row}), and that most of the rest is another {refugee_regional} that the City passes on to nearby municipalities. The row doesn't mention refugees, so that is an inference.",
             "Without it, and with the same expenses, revenues would be {revenue_without} and the surplus {surplus_without}."),
            ("Estimates", None, None, None),
            ("Interest share of debt charges", ({"line": "Debt interest"}, 1),
             "The City's file has one row for debt charges (row 214). We count {interest_share} as interest, because the City's 2020 financial report takes {principal_report} of principal out of the budget (PDF p. 95). "
             "The budget book's sinking fund levies, {sinking_fund}, are almost the same (PDF p. 100).",
             "For each percentage point more interest, the operating surplus would be about {one_point} lower. The report also says that {principal_paid} of principal was repaid (PDF p. 81), for the City and its agencies together. "
             "That is {higher_share} of the row. The surplus would then be about {higher_surplus} higher."),
            ("Where the provincial gas tax is", ({"group_rule": "R08"}, -1),
             "We count it as provincial support, which is our correction to the City's record. No 2020 row names it. We took it from row 5113, a reserve draw. The budget book has this amount (PDF p. 106), and so does the City's reserve forecast, where it comes into a fund and goes out again in the same year (PDF p. 9).",
             "Counted as a transfer, revenues and the surplus would be lower by this amount."),
            ("The rest of the gas tax row", (({"row": "5113", "rule": "C01"}, {"rule": "J05", "line": "Contributions from reserves"}), -1),
             "It stays a reserve draw. We think that it comes from the sick leave fund and the police sick pay fund, because the amounts fit the City's reserve forecast (PDF pp. 7 and 16).",
             "Counted as revenue, revenues and the surplus would both be higher by this amount."),
            ("Who pays, or what it's for", None, None, None),
            ("Provincial money for repairs to social housing", ({"rule": "C38"}, -1),
             "We count it as provincial support, which is our correction to the City's record. The City lists it with revenues, as a transfer from capital (row 10217). "
             "The program's budget notes explain the increase in that transfer by a \"fully funded provincial time-limited program\" (PDF p. 9). They also show {shelter_repairs} of provincial financing for its capital projects, "
             "and a project of that amount that we think is for repairs at Toronto Community Housing (PDF pp. 15 and 27). No document says outright that this row is provincial money.",
             "Taken off grants and transfers, as in revisions 1 to 3, revenues and expenses would both be lower by this amount. The surplus wouldn't change."),
            (*LABELLED_OTHER[:2],
             "We count it as outsourcing. The largest amounts are in the TTC ({other_expenses_ttc}), the Toronto Police Service ({other_expenses_police}), the Toronto Parking Authority ({other_expenses_parking}) and Exhibition Place ({other_expenses_exhibition}).",
             LABELLED_OTHER[3]),
            ("Corporate pay and benefits", (CORPORATE_PAY_2020, 1),
             "Three rows in the City's corporate expenses, not in any program. We count them as direct service costs, as the City lists them. The budget book's table for these expenses has no line for salaries (PDF p. 104). "
             "We think that {sick_pay} of it (row 5086) is paid from the Sick Leave Reserve Fund, because the City planned to draw the same amount (reserve forecast, PDF p. 7). "
             "Part of the rest may be for the police parking enforcement unit, and part for employee benefits. These are inferences.",
             "If it isn't an outside expense at all, expenses would be lower and the surplus higher by this amount. In another expense group, the totals wouldn't change."),
            ("Dividend, probably from Toronto Hydro", (105.0, None),
             "We count it as outside revenue, because Toronto Hydro's own accounts aren't in the City's file. The budget book shows this much dividend income and {interest_earned} of interest and investment earnings (PDF p. 106). We think that both are in row 5120 ({investment_row}). "
             "The book doesn't say who pays the dividend. The City's year-end report ties it to Toronto Hydro's earnings (Operating Variance Report, PDF p. 61). These are inferences.",
             "Counted as money moved inside the City, revenues would be {revenue_no_dividend} and the surplus {surplus_no_dividend}."),
            ("Revenue with no named payer", ({"item": ("Sundry Revenue", "Contrib - Other", "Cont-Others"), "type": "revenue"}, -1),
             "We count it as outside revenue. The labels are only \"Sundry Revenue\", \"Contrib - Other\" or \"Cont-Others\". Includes the next two items.",
             "The surplus would be lower by any part that came from City reserves. " + EVEN_BOTH),
            ("Sundry revenue in the corporate accounts", ({"row": "5129", "item": "Sundry Revenue"}, -1),
             "We count it as outside revenue. We think that {casino} of it is the City's share of casino revenue, because the budget book has that amount (PDF p. 106) and no row names it. The files don't explain the other {sundry_rest}.",
             "If the unexplained part came from a City reserve, the surplus would be lower by that part. If another City program paid it, revenues and expenses would fall equally."),
            ("Toronto Atmospheric Fund", ({"row": "13263", "item": "Sundry Revenue"}, -1),
             "Most of the fund's revenue. We count it as outside revenue, but the label doesn't say who pays. The budget book's totals leave the fund out.",
             "If it came from a City reserve, the surplus would be lower by this amount. If another City program paid it, revenues and expenses would fall equally."),
            ("Fees in the corporate accounts", ({"row": "5114", "item": "Fees, Svc Charges"}, -1),
             "We count it with user fees and licences, where the City lists it (row 5114). We think that about {tag_fees} of it is from parking tags, because that is what the budget book's parking tag revenue leaves after the fines (PDF p. 106). The files don't explain the other {fees_rest}.",
             "If the unexplained part came from a City reserve, the surplus would be lower by that part. If another City program paid it, revenues and expenses would fall equally."),
            ("Police grants from a government that isn't named", ({"row": ("14784", "14785"), "item": ("Government Grants", "Grants & Subsidies")}, -1),
             "Two rows in the Toronto Police Service. We count them with all other revenue, because the files don't say which government pays.",
             "As provincial or federal support, they would move between revenue lines. Total revenues wouldn't change."),
            ("Exhibition Place recoveries", ({"program": "Exhibition Place", "item": "Other Recoveries"}, -1),
             "The City labels them recoveries, so they reduce expenses. The program's budget notes count them with sundry and other revenues (PDF p. 17).",
             "If they are ordinary income, revenues and expenses would both rise by this amount."),
            ("Recoveries and revenue in the corporate accounts",
             ({"row": ("220", "5093", "5095", "5096", "5124"), "item": ("Other Recoveries", "Fees, Svc Charges", "Sundry Revenue")}, -1),
             "Five rows that we use to lower expenses, because the City labels them recoveries or lists them inside its corporate expenses. The files don't say what they are for, or what they recover.",
             "If they are ordinary revenue, revenues and expenses would both rise by this amount. The surplus wouldn't change."),
            ("Loan repayments from the City's agencies", ({"rule": "C25"}, -1),
             "The City labels the row a recovery, so it reduces expenses. We read \"Abcs\" in its label as the City's agencies, boards and commissions. We didn't find the rows that pay it.",
             "If it is ordinary revenue, revenues and expenses would both rise by this amount. The surplus wouldn't change."),
            ("Corporate costs labelled only \"Other Expenses\"", ({"row": "5107", "item": "Other Expenses"}, 1),
             "One row inside the City's corporate revenues (row 5107). We count it as a cost of raising those revenues, so it lowers them. The files don't say what it pays for.",
             "Counted as an expense, revenues and expenses would both rise by this amount. The surplus wouldn't change."),
            ("Other revenue in Capital & Corporate Financing", ({"row": ("219", "221"), "item": ("Interest Income", "Prov Grants/Subs")}, -1),
             "Two rows that we count as outside revenue, following the City's labels: interest and a provincial subsidy.",
             "Any part that came from inside the City would make revenues too high."),
            ("The largest draw on reserves", ({"row": "5091", "item": "Cont From Res Fund"}, -1),
             "We count it as a transfer, like the other draws (row 5091). The row names no fund. Amounts in the City's reserve forecast add up to it: insurance, retiree benefits, sick leave and workers' compensation (PDF pp. 6 and 7).",
             OUTSIDE_FIRST),
            money_drawn(OLD_DRAWS.format(what="the largest draw and the rest of the gas tax row, above")),
            ("Draws on restricted reserve funds", (79.1, None),
             "Eight funds, including Public Realm, Building Code and Tree Canopy, whose names suggest outside or restricted money. The City's reserve forecast shows these draws (PDF pp. 9, 12, 20, 21 and 23). "
             "We can't match them to rows, because no label names a fund. They should be in the money drawn from reserves, above. The list isn't complete, and the forecast came with the proposed budget.",
             OUTSIDE_FIRST),
            boards("2041"),
            ("Toronto Community Housing", (251.0, None),
             "We treat it as an outside organization, because its own accounts aren't in the City's file. This is the City's yearly subsidy to it, from the budget book (PDF p. 103). No row names the subsidy. "
             "We think that it is inside the rows of Shelter, Support & Housing Administration, because that program's expenses are higher than in the book by this amount.",
             "Including the whole corporation would raise both revenues and expenses."),
            ("Income credits", ({"row": "13973", "item": "Income Credits"}, -1),
             "One negative row that lowers grants and transfers (row 13973). The files don't explain it. We left it where the City put it.",
             "If it is really revenue, revenues and expenses would both rise by this amount."),
            ("Judgements about the groups", None, None, None),
            HOTEL_RENT,
            ("Shelter rent", ({"row": "9770", "item": "Rental Of Prop."}, 1),
             "Counted as direct service costs, because its label is for ordinary rent (row 9770).",
             "Counted as outsourcing, like the hotel rooms, it would move between expense groups. Total expenses wouldn't change."),
            ("Services or salaries", (12.2, None),
             "The City's file has this much under services that the budget book has under salaries (PDF p. 109). The files don't explain it. We follow the City's file.",
             "With the book's figures, direct service costs would be up to this much higher, and outsourcing lower. Total expenses wouldn't change."),
            ("General financial expenses", ({"group_rule": "E13"}, 1),
             "Counted as direct service costs. The TTC has most of it ({financial_ttc}). The file doesn't say what it pays for. We think that the TTC's part is mostly insurance and claims.",
             "Counted as grants and transfers, where the City files it, it would move between expense groups. Total expenses wouldn't change."),
            ("Judgements about the circle around the City", None, None, None),
            water_waste("rows 15976 and 12853", '24 and 21', "344 and 304"),
            ("Costs charged to capital projects", ({"rule": "C20"}, -1),
             "The City lists this money from its capital budget as revenue. We use it to lower direct service costs, as the City does in its 2026 file.",
             "Treated as a transfer from capital, expenses would be higher and the surplus lower by this amount. Left as revenue, revenues and expenses would both be higher."),
            RESERVES_FOR_COSTS,
            DEVELOPMENT_CHARGES,
            planning_act_item(" Property owners pay it under development agreements (budget book, PDF p. 52)."),
            ("The Parking Authority's surplus", ({"rule": "C30"}, 1),
             "Counted as a transfer (row 14758). The City lists it as an expense of the Authority. {parking_dividend} of it is the dividend, which the City lists again as revenue (row 5133).",
             "Left as an expense, expenses would be higher and the surplus lower by this amount."),
            ("Parking Authority earnings kept for capital", ({"item": "(added) Contribution To Capital"}, 1),
             "The rest of that surplus. The files don't say where it goes. The Authority's budget notes show that it pays for most of its capital projects from its own earnings (PDF p. 12), so we think that it keeps the money for them.",
             "It would be on another transfer line. The surplus wouldn't change."),
            ("Contribution from current", ({"rule": "C27"}, -1),
             "Counted as a transfer (row 217). It lowers the amount going to capital projects. Council's decision explains {council_recoveries} of it, as capital money left over from earlier years (agenda item 2020.EX13.2, PDF pp. 5, 20 and 23 of our copy). That the other {from_current_rest} is the same kind of money is an inference.",
             "Counted as revenue, as the City does, revenues and the surplus would both be higher by this amount."),
            ("Payments labelled from and to \"current\"", ({"rule": "C28"}, -1),
             "We think that they are City programs paying each other, so we treat them like the charges between divisions. The largest is the same amount on both sides (rows 14780 and 4380). The 2019 file has similar arrangements under the City's inter-divisional labels. The other rows are our judgement.",
             "Left as the City lists them, revenues would be higher by this amount, and expenses too. The surplus wouldn't change."),
            ("Internal charges that don't cancel", ({"line": "Internal charges"}, -1),
             "The divisions plan to recover this much more than they are charged. We left the gap in the statement. Most of it is in the payments labelled from and to \"current\". The rest is in what other divisions recover from Toronto Water and Solid Waste. The files don't say which side is wrong.",
             "If the City had budgeted the two sides equally, expenses would be up to this much higher, and the surplus lower."),
            ("Toronto Water's payment to the conservation authority", ({"rule": "C18"}, -1),
             "Counted once. It is in the City's file twice: as Toronto Water's cost, and as revenue of the Toronto and Region Conservation Authority. The authority's budget notes name Toronto Water as a source (PDF p. 7).",
             "Counted twice, as the City lists it, revenues and expenses would both be higher by this amount."),
            tax_grants("5088"),
            ("Property tax the City may pay itself", (PROPERTY_TAX_PAID, 1),
             "City programs budget this for property tax and payments in lieu of it. We left it in. The Parking Authority budgets the most, {parking_realty} (row 14748). The City's 2020 financial report says that it paid the City {parking_realty_paid} (PDF p. 76).",
             "The part that comes back to the City would come out of both revenues and expenses."),
        ],
        "typed_note": "The five figures in blue were typed in, from the City's budget book and reserve forecast. The others are calculated from the Rows sheet. Amounts in the text that come from a City document give its page.",
        "changes": {1: ["The first version for this year."],
                    2: [CHANGE_FAIR_RENT, CHANGE_GRANT_R18, CHANGE_BOARDS, CHANGE_PLANNING, CHANGE_TERMS, CHANGE_GOOGLE, CHANGE_REVIEW, CHANGE_WHY],
                    3: CHANGE_LEVIES,
                    4: audit_fixes(LEVIES_TO_CAPITAL + WASTE_TO_CAPITAL + CHILDCARE_TO_CAPITAL, own=(
                        "{housing_repairs} for repairs to social housing now counts as provincial support (rules C38 and R23). It was taken off Grants and transfers. This too is our correction to the City's record: "
                        "the City labels it as a transfer from capital, but its budget notes tie the increase in that transfer to a provincial program. Revenues and expenses are each {housing_repairs} higher.",))},
    },
    # ------------------------------------------------------------------------------ 2019
    "2019": {
        "reviewed": "A separate AI review checked the figures and our changes against the City's file, before revision 1 of this spreadsheet was made. " + last_review(3),
        "renamed": {3: SPECIAL_LEVIES_NAMES},
        "figures": {
            "charged": ("millions", {"category": "Inter-Divisional Charges"}, 1),
            "recovered": ("millions", {"category": "Inter-Divisional Recoveries"}, -1),
            "refugee_row": ("millions", {"rule": "C31"}, -1),
            "refugee_request": ("typed", "$45.4M", "budget book, PDF p. 109"),
            "refugee_exact": ("typed", "$45.404M", "agenda item 2019.EX2.5, PDF p. 5"),
            "revenue_without": ("less", {"type": "revenue"}, -1, "refugee_exact"),
            "surplus_without": ("less", {"type": ("revenue", "expense")}, -1, "refugee_exact"),
            "investment_row": ("millions", {"row": "15957", "item": "Investment Income"}, -1),
            "interest_earned": ("typed", "$120.2M", "budget book, PDF p. 163"),
            "dividend": ("typed", "$97.8M", "budget book, PDF p. 163"),
            "revenue_no_dividend": ("less", {"type": "revenue"}, -1, "dividend"),
            "surplus_no_dividend": ("less", {"type": ("revenue", "expense")}, -1, "dividend"),
            "capital_staff": ("millions", {"group_rule": "E11"}, -1),
            "financial": ("millions", {"group_rule": "E13"}, 1),
            "financial_ttc": ("millions", {"row": "15739", "item": "Finance Exp General"}, 1),
            "green_lane": ("millions", {"rule": "C32"}, -1),
            "green_lane_gap": ("millions", {"row": ("16452", "16457")}, 1),
            "income_credits": ("millions", {"row": "5024", "item": "Income Credits"}, -1),
            "other_expenses_conventional": ("millions", {**OTHER_EXPENSES, "program": "Toronto Transit Commission - Conventional"}, 1),
            "other_expenses_parking": ("millions", {**OTHER_EXPENSES, "program": "Toronto Parking Authority"}, 1),
            "other_expenses_exhibition": ("millions", {**OTHER_EXPENSES, "program": "Exhibition Place"}, 1),
            "corporate_pay": ("millions", CORPORATE_PAY_2019, 1),
            "sick_pay": ("millions", {"row": "15853", "item": "Sick Pay"}, 1),
            **WATER_WASTE_FIGURES,
            "housing_costs": ("millions", {"program": "Shelter, Support & Housing Administration", "city_side": "Expenses"}, 1),
            "parking_dividend": ("millions", {"item": "(added) Dividend To City"}, 1),
            "parking_kept": ("millions", {"item": "(added) Contribution To Capital"}, 1),
            "notes_city_share": ("typed", "$56.558M", "the Parking Authority's budget notes, PDF p. 35"),
            "retained": ("typed", "81%", "the Parking Authority's budget notes, PDF p. 29"),
            "casino": ("typed", "$27.9M", "budget book, PDF p. 163"),
            "sundry_rest": ("less", {"row": "15958", "item": "Sundry Revenue"}, -1, "casino"),
            "tag_fees": ("typed", "$23.9M", "the book's parking tag revenue less the fines in row 15955, budget book, PDF p. 163"),
            "fees_rest": ("less", {"row": "15942", "item": "Fees, Svc Charges"}, -1, "tag_fees"),
            "draws_unmatched": ("without", {"rule": "C01"}, {"row": ("15915", "15844", "15916"), "rule": "C01"}, -1),
            "createto": ("millions", {"row": "14654", "item": "Cont - Local Boards"}, -1),
            "parking_realty": ("millions", {"row": "18314", "item": "Realty Taxes"}, 1),
            "trca_costs": ("millions", {"program": "Toronto & Region Conservation Authority", "city_side": "Expenses"}, 1),
            "trca_fees": ("millions", {"row": ("14769", "14770"), "item": ("Fees, Svc Charges", "Dev App Revenues")}, -1),
            "one_point": ("debt_at", 44, 1),
            "principal_report": ("typed", "$365M", "2019 financial report, PDF p. 79"),
            "sinking_levies": ("typed", "$315.5M", "budget book, PDF p. 100"),
            # The interest share if the levies, 315,499,453.71, are the principal in the row of 637,405,887.38
            "levies_lower": ("debt_at", 50.5025, 1),
        },
        "named_rows": {"3802": "Rental Of Prop.", "3849": "Fed Grants/Subs", "5024": "Income Credits", "14654": "Cont - Local Boards",
                       "14771": "Contrib - Other", "15739": "Finance Exp General", "15841": "Debt Charges", "15851": "Rec.From Abcs-Loan R",
                       "15853": "Sick Pay", "15863": "Full Time Reg Py Sap", "15886": "Other Expenses", "15915": "Cont From Res Fund", "15919": "Tax Levy",
                       "15925": "Other Expenses", "15940": "F/P/M-Prov Contrib", "15942": "Fees, Svc Charges", "15951": "Cont From Res Fund", "15955": "Fines",
                       "15957": "Investment Income", "15958": "Sundry Revenue", "15959": "Trans Fr Parking", "16452": "Transfers-Others", "16457": "Other Recoveries",
                       "18302": "Cont To Res Fnds", "18314": "Realty Taxes", "18323": "Trns-Local Bds & Agc", "18629": "Trns-Local Bds & Agc", "18635": "Cont To Res Fnds"},
        "leave_out": {"J01", "J02", "J05"},
        "revenue": {
            "Provincial support": "Provincial subsidies, plus {gas_tax} of gas tax that the City shows as a reserve draw (row 15951). Counting the gas tax here is our correction to the City's record.",
            "Property tax and special levies": "The property tax levy, supplementary taxes and a smaller tax levy (row 15919), less tax that isn't expected to be collected. "
                                               "Includes {levies} from special levies for the City Building Fund and the Scarborough subway, which goes to capital (see To capital).",
            "Federal support": "Federal subsidies. {child_care} is for child care. Includes {refugee_request} for refugees that the City had requested. The budget documents don't say that it was confirmed (see Open items).",
            "All other revenue": "Investment income, including a dividend that is probably Toronto Hydro's, fines, payments in lieu of tax, the part of the hotel tax that the City keeps, "
                                 "the sign tax, other taxes and smaller items.",
        },
        "expense": {
            "Direct service costs": "Salaries, benefits, materials and equipment, plus insurance, rentals, phones, training, travel, {financial} of general financial expenses and the property tax the City pays. "
                                    "Less {capital_staff} of costs charged to capital projects.",
            "Grants and transfers": "Payments to people and organizations, including social assistance and housing. Less {green_lane} recovered at the Green Lane landfill, which we set against a cost beside it, "
                                    "and {income_credits} labelled \"Income Credits\".",
        },
        "internal_charges": "What City divisions charge each other ({charged}), less what they recover ({recovered}). The two sides should cancel, but the divisions plan to recover slightly more than they are charged. "
                            "The gap is too small to show here. It is in the City's budget, and we didn't adjust it. "
                            "Both sides are about twice as large as in our 2020 statement. The 2020 budget book shows the 2019 figures adjusted to remove charges between divisions (PDF p. 136, and many other programs' pages).",
        "transfers": {
            "To capital": "Operating money used for capital projects. Includes what Toronto Water and Solid Waste set aside ({water_waste}), {parking_kept} that we think the Parking Authority keeps for its own projects, "
                          "{levies} from special property tax levies, and what the City calls capital from current. The City labels some of it as contributions to reserves.",
        },
        "step_words": {
            "Charges between City divisions": "One division pays another. Counting both sides would count the cost twice. The two sides don't quite cancel, so a small amount stays on the line Internal charges.",
        },
        "steps": [WATER_WASTE_STEP,
                  ("The Parking Authority's surplus, split in two", ["C30", "J03"],
                   "The City lists this surplus as an expense of the Authority. But part of it is paid to the City, and we think that the Authority keeps the rest for capital projects."),
                  ("Loan repayments from the City's agencies", ["C25"],
                   "The City's label calls this row a recovery, so it is shown as a reduction in cost. That the payers are the City's own agencies is an inference."),
                  ("Costs charged to capital projects", ["C20"],
                   "The capital budget pays back staff and other costs spent on capital projects. Shown as a reduction in cost, not as revenue."),
                  ("The recovery at the Green Lane landfill", ["C32"],
                   "Shown as a reduction in the cost beside it, in grants and transfers. We think that the two are one movement inside the City. That is our judgement."),
                  ("Corporate costs and revenues listed on the opposite side", ["C14", "C15", "C16"],
                   "For example, the costs of collecting a tax now reduce that tax revenue.")],
        "added": [("The Parking Authority's surplus, split in two", ["J03"])],
        "not_steps": {"C31", "C33"},
        "steps_footnote": "The provincial gas tax ({gas_tax}, rule C33) and one row of federal support ({refugee_row}, rule C31) aren't steps. "
                          "The City lists them under revenues, and we keep them there. "
                          "The total in the City's budget book is lower than the City's total here, because it leaves out the special property tax levies ({levies}). "
                          "They explain the whole difference (budget book, PDF p. 161). Without the three fee-funded programs and the levies, the City's categories agree with the book's table "
                          "once the property tax and the category \"Other Subsidies\" are counted as the book counts them (PDF p. 166).",
        "rule_names": {
            "E11": "Less: staff and other costs charged to capital projects",
            "E13": "General financial expenses, mostly the TTC's",
            "E16": "Less: the recovery at the Green Lane landfill, set against the cost beside it",
            "R01": "Other taxes (the City labels this row \"Tax Levy\")",
        },
        "change_rules": {
            "C01": ("Money taken from reserves",
                    "The City's budget counts money taken from a reserve as revenue. We don't, because it came in earlier. Reserve draws that hold money from outside the City have codes of their own: C17, C19 and C33."),
            **CHILDCARE_CAPITAL, **WATER_WASTE_RULES,
            "C07": ("Rows labelled \"Other Recoveries\"",
                    "The City's label calls them recoveries, so they lower expenses. The file doesn't say who pays. Two corporate rows are unexplained, so using them to lower expenses is our judgement (see Open items)."),
            "C08": PROVINCE_RECOVERIES,
            "C14": ("Hotel tax passed on",
                    "The City collects this money and passes it on, so it lowers hotel tax revenue. It is about half of the tax, and the City keeps the rest. The 2019 files don't say who receives it."),
            "C16": BUDGET_BOOK_FEES,
            "C20": CAPITAL_PAYS_BACK,
            "C25": ("Loan repayments from the City's agencies",
                    "The City's label calls this row a recovery, so it lowers expenses. That is our judgement. That the payers are the City's own agencies is an inference."),
            "C30": ("The Parking Authority's surplus",
                    "The City lists it as an expense of the Authority. A surplus isn't a cost, and this money stays with the City or its Authority, so it's a transfer. J03 splits it in two."),
            "C31": ("Federal money for shelters, mostly requested",
                    "No change. We think that this row holds money for refugees that the City had requested from the federal government. The budget documents don't say that it was confirmed. "
                    "It stays in revenue, because Council approved the budget with it. That is our judgement."),
            "C32": ("The recovery at the Green Lane landfill",
                    "Its label makes it a recovery, so it lowers expenses. We think that it and a cost in the same activity are two sides of one movement inside the City, so it is set against that cost (E16). "
                    "That is our judgement, based on an inference. The surplus is the same either way."),
            "C33": ("Provincial gas tax, labelled as a reserve draw",
                    "The Province pays it, and it only passes through a reserve fund, so it counts as provincial revenue. That is our correction to the City's record. The budget book and the City's reserve forecast both have this amount of gas tax. "
                    "The whole row is gas tax, so no added entry is needed."),
            "J03": ("Added: the Parking Authority's surplus, split in two",
                    "One added row takes out the City's row (C30). Two put it back, as the dividend paid to the City and the rest, so this entry comes to zero. That the rest is for the Authority's capital projects is an inference."),
        },
        "group_reasons": {
            "E01": "One division's charge is another's recovery, so the two sides should cancel. In 2019 the recoveries are slightly larger. The gap is in the City's budget.",
            "E02": UNCERTAIN_OFFSETS,
            "E08": PURCHASED + " The total is after one negative row that the files don't explain (see Open items).",
            "E09": "The City's own staff, and what supports them. The files don't explain {corporate_pay} of corporate pay and benefits (see Open items).",
            "E11": REPAYS_STAFF, "E13": FINANCIAL_EXPENSES,
            "E16": "The recovery goes with the cost that it most nearly matches, which is in grants and transfers. That is our judgement (C32). Total expenses are the same either way.",
            "R01": "The label says \"Tax Levy\", but it isn't the property tax levy. The amount matches the budget book's line for other tax revenues.",
            "R05": "The City files these under Taxation, along with water charges and other taxes. This rule picks out only the property tax rows. "
                   "The smallest one matches a cost in the budget book for tax rebates to charities, so we think that it pays for those. That is an inference.",
            "R08": "Provincial money that only passes through a reserve fund. Counting it as revenue is our correction to the City's record (C33).",
            "R09": "Paid by the federal government. The City had requested part of it, and the budget documents don't say that it was confirmed (C31).",
            "R18": "Money that we count as coming from outside, and that fits no other line. Some payers aren't named in the City's file.",
        },
        "open_items": [
            ("Money that wasn't certain", None, None, None),
            ("Federal money for refugees, requested", (45.4, None),
             "We count it as federal support. The budget book says that the City has requested this amount from the federal government for refugee and regional response expenses (PDF p. 109). "
             "Council's decision asks for it again (agenda item 2019.EX2.5, PDF p. 5). The budget documents don't say that it was confirmed. "
             "We think that it is in row 3849 ({refugee_row}). The row doesn't mention refugees, so that is an inference.",
             "Without it, and with the same expenses, revenues would be {revenue_without} and the surplus {surplus_without}. "
             "The City's year-end report doesn't say whether the money arrived (Operating Variance Report, PDF p. 30)."),
            ("Estimates", None, None, None),
            ("Interest share of debt charges", ({"line": "Debt interest"}, 1),
             "The City's file has one row for debt charges (row 15841). We count {interest_share} as interest, because the City's 2019 financial report takes {principal_report} of principal out of the budget (PDF p. 79). "
             "The weak point: the report's summary calls that figure \"Debt principal repayments, including sinking fund earnings\" (PDF p. 15). "
             "Those earnings aren't paid from the row, so the principal in it may be less, and the interest more. The figures don't show how much.",
             "For each percentage point more interest, the operating surplus would be about {one_point} lower. "
             "With the sinking fund levies alone as principal ({sinking_levies}, budget book, PDF p. 100), the surplus would be {levies_lower} lower."),
            ("The Parking Authority's dividend, against its notes", (4.8, None),
             "We use the dividend in the City's file, {parking_dividend}. The budget book has the same amount (PDF p. 163), and so does the City's year-end report (Operating Variance Report, PDF p. 20). "
             "The Authority's budget notes put the City's share at {notes_city_share} (PDF p. 35), which is this much more. The files don't explain the difference. The notes show what staff recommended.",
             "With the notes' figure, the dividend would be higher by this amount, and the earnings kept for capital lower. Both are transfers, so the surplus wouldn't change."),
            ("Who pays, or what it's for", None, None, None),
            (*LABELLED_OTHER[:2],
             "We count it as outsourcing. The largest amounts are in the TTC's conventional service ({other_expenses_conventional}), the Toronto Police Service ({other_expenses_police}), "
             "the Toronto Parking Authority ({other_expenses_parking}) and Exhibition Place ({other_expenses_exhibition}).",
             LABELLED_OTHER[3]),
            ("Corporate pay and benefits", (CORPORATE_PAY_2019, 1),
             "Three rows in Non-Program Expenditures, one of the City's corporate programs. We count them as direct service costs, as the City lists them. "
             "Council's decision lists positions in the City's corporate accounts, most of them for parking tag enforcement and operations (agenda item 2019.EX2.5, PDF p. 26). "
             "So we think that the pay in row 15863 is mostly for those. We think that {sick_pay} of it (row 15853) is paid from the Sick Leave Reserve Fund, "
             "because the City planned to draw the same amount (reserve forecast, PDF p. 11). These are inferences.",
             "If it isn't an outside expense at all, expenses would be lower and the surplus higher by this amount. In another expense group, the totals wouldn't change."),
            ("Dividend, probably from Toronto Hydro", (97.8, None),
             "We count it as outside revenue, because Toronto Hydro's own accounts aren't in the City's file. The budget book shows this much dividend income and {interest_earned} of interest and investment earnings (PDF p. 163). "
             "We think that both are in row 15957 ({investment_row}). The book doesn't say who pays the dividend. "
             "The City's year-end report explains its dividend income by Toronto Hydro's earnings (Operating Variance Report, PDF p. 66). These are inferences.",
             "Counted as money moved inside the City, revenues would be {revenue_no_dividend} and the surplus {surplus_no_dividend}."),
            ("Revenue with no named payer", ({"item": ("Sundry Revenue", "Contrib - Other", "Cont-Others"), "type": "revenue"}, -1),
             "We count it as outside revenue. The labels are only \"Sundry Revenue\", \"Contrib - Other\" or \"Cont-Others\". Includes the next item.",
             "The surplus would be lower by any part that came from City reserves. " + EVEN_BOTH),
            ("Sundry revenue in the corporate accounts", ({"row": "15958", "item": "Sundry Revenue"}, -1),
             "We count it as outside revenue. We think that {casino} of it is the City's share of casino revenue, because the budget book has that amount (PDF p. 163) and no row names it. "
             "The files don't explain the other {sundry_rest}.",
             "If the unexplained part came from a City reserve, the surplus would be lower by that part. If another City program paid it, revenues and expenses would fall equally."),
            ("Fees in the corporate accounts", ({"row": "15942", "item": "Fees, Svc Charges"}, -1),
             "We count it with user fees and licences, where the City lists it (row 15942). We think that about {tag_fees} of it is from parking tags, "
             "because that is what the budget book's parking tag revenue leaves after the fines in row 15955 (PDF p. 163). The files don't explain the other {fees_rest}. "
             "The parking tag budget notes suggest that the fee for unpaid tickets brings in less than our estimate for parking tags, so the unexplained part is probably larger (PDF pp. 19 and 20).",
             "If the unexplained part came from a City reserve, the surplus would be lower by that part. If another City program paid it, revenues and expenses would fall equally."),
            ("Provincial money labelled \"F/P/M-Prov Contrib\"", ({"row": "15940", "item": "F/P/M-Prov Contrib"}, -1),
             "One row in Non-Program Revenues (row 15940). We count it as provincial support, because the label names the province. The files don't say what it is for.",
             "If it came from a City reserve, the surplus would be lower by this amount. If another City program paid it, revenues and expenses would fall equally."),
            ("Other revenue in Capital & Corporate Financing", ({"row": ("15842", "15848"), "item": ("Prov Grants/Subs", "Interest Income")}, -1),
             "Two rows that we count as outside revenue, following the City's labels: a provincial subsidy and interest.",
             "Any part that came from inside the City would make revenues too high."),
            ("Corporate costs labelled only \"Other Expenses\"", ({"row": "15886", "item": "Other Expenses"}, 1),
             "One row in Non-Program Expenditures (row 15886). We count it as outsourcing. The files don't say what it pays for.",
             "If it is paid to another part of the City, expenses would be too high by this amount."),
            ("A cost of raising revenue, labelled only \"Other Expenses\"", ({"row": "15925", "item": "Other Expenses"}, 1),
             "One row inside the City's corporate revenues (row 15925). We count it as a cost of raising those revenues, so it lowers them. The files don't say what it pays for.",
             "Counted as an expense, revenues and expenses would both rise by this amount. The surplus wouldn't change."),
            ("Recoveries and fees in the corporate accounts",
             ({"row": ("15913", "15851", "15850", "15918"), "item": ("Fees, Svc Charges", "Rec.From Abcs-Loan R", "Other Recoveries")}, -1),
             "Four rows that we use to lower expenses, because the City labels them recoveries or lists them inside its corporate expenses. "
             "One label suggests loan repayments from the City's agencies (row 15851). The files don't say which agencies pay, or what the other rows are for.",
             "If they are ordinary revenue, revenues and expenses would both rise by this amount. The surplus wouldn't change."),
            boards("14654"),
            ("Toronto Community Housing", (243.4, None),
             "We treat it as an outside organization, because its own accounts aren't in the City's file. This is the City's yearly subsidy to it, from the budget book (PDF p. 161). "
             "No row names the subsidy. The book says that it is in the budget of Shelter, Support & Housing Administration (PDF p. 222). That program's expenses here, {housing_costs}, match the book's amount for that budget.",
             "Including the whole corporation would raise both revenues and expenses."),
            ("Income credits", ({"row": "5024", "item": "Income Credits"}, -1),
             "One negative row in Toronto Employment & Social Services, which lowers grants and transfers (row 5024). The files don't explain it, and the program's budget notes don't mention income credits. "
             "We left it where the City put it.",
             "If it is really revenue, revenues and expenses would both rise by this amount. The surplus wouldn't change."),
            ("Judgements about the groups", None, None, None),
            ("The Green Lane pair", ({"rule": "C32"}, -1),
             "A cost (row 16452) and a recovery (row 16457) in the activity for the Green Lane landfill. Neither is in the 2020 file, and the two went away together. "
             "We think that they are two sides of one movement inside the City. The files don't explain them. The recovery lowers expenses because of its label, and we set it against the cost, in grants and transfers.",
             "Left as the City lists it, the recovery would be revenue, and revenues and expenses would both be higher by this amount. If the pair is internal and comes out, revenues wouldn't change, expenses would be {green_lane_gap} lower, and the surplus {green_lane_gap} higher."),
            HOTEL_RENT,
            ("Shelter rent", ({"row": "3802", "item": "Rental Of Prop."}, 1),
             "Counted as direct service costs, because its label is for ordinary rent (row 3802).",
             "Counted as outsourcing, like the hotel rooms, it would move between expense groups. Total expenses wouldn't change."),
            ("General financial expenses", ({"group_rule": "E13"}, 1),
             "Counted as direct service costs. The TTC has most of it ({financial_ttc}, row 15739). The file doesn't say what it pays for. "
             "We think that the TTC's part is mostly insurance and claims, because its 2025 file has rows labelled insurance instead. That is an inference.",
             "Counted as grants and transfers, where the City files it, it would move between expense groups. Total expenses wouldn't change."),
            ("Judgements about the circle around the City", None, None, None),
            water_waste("rows 18635 and 18302", None, "277, 295 and 298"),
            ("Costs charged to capital projects", ({"rule": "C20"}, -1),
             "The City lists this money from its capital budget as revenue. We use it to lower direct service costs. The budget book says that capital positions are fully recovered from capital projects (PDF p. 517).",
             "Treated as a transfer from capital, expenses would be higher and the surplus lower by this amount. Left as revenue, revenues and expenses would both be higher."),
            RESERVES_FOR_COSTS,
            ("Provincial gas tax", ({"rule": "C33"}, -1),
             "The City lists the row as a draw from a reserve fund (row 15951). We count all of it as provincial support, which is our correction to the City's record. The budget book has this amount of gas tax (PDF p. 163), "
             "and the City's reserve forecast shows it coming into a fund and going out again in the same year (PDF p. 13).",
             "Counted as a transfer, revenues and the surplus would be lower by this amount."),
            DEVELOPMENT_CHARGES,
            planning_act_item(" Property owners pay it under development agreements (budget book, PDF p. 54)."),
            ("The Parking Authority's surplus", ({"rule": "C30"}, 1),
             "Counted as a transfer (row 18323). The City lists it as an expense of the Authority. {parking_dividend} of it is the dividend, which the City lists again as revenue (row 15959).",
             "Left as an expense, expenses would be higher and the surplus lower by this amount."),
            ("Parking Authority earnings kept for capital", ({"item": "(added) Contribution To Capital"}, 1),
             "The rest of that surplus. The files don't say where it goes. The Authority's budget notes say that its capital plan is funded mostly, {retained}, by its retained earnings (PDF p. 29), "
             "so we think that it keeps the money for that.",
             "It would be on another transfer line. The surplus wouldn't change."),
            ("The largest draw on reserves", ({"row": "15915", "item": "Cont From Res Fund"}, -1),
             "We count it as a transfer, like the other draws (row 15915). The row names no fund. Amounts in the City's reserve forecast add up to it: insurance, employee benefits, sick leave, "
             "workers' compensation and innovation (PDF pp. 7, 8 and 11).",
             OUTSIDE_FIRST),
            money_drawn(OLD_DRAWS.format(what="the largest draw, above")),
            ("Draws on restricted reserve funds", (85.9, None),
             "Ten funds, including Public Realm, National Child Benefit Support, Building Code Act and Tree Canopy, whose names suggest outside or restricted money. "
             "The City's reserve forecast shows these draws (PDF pp. 14, 19, 20 and 21). We can't match them to rows, because no label names a fund. "
             "They should be in the money drawn from reserves, above. The list isn't complete, and the forecast came with the recommended budget.",
             OUTSIDE_FIRST),
            ("Toronto Water's payment to the conservation authority", ({"rule": "C18"}, -1),
             "Counted once. It is in the City's file twice: as Toronto Water's cost (row 18629), and as revenue of the Toronto and Region Conservation Authority (row 14771). "
             "The authority's 2020 budget notes name Toronto Water as a source (PDF p. 7). In 2019 the authority is shown with its whole budget, {trca_costs} of costs, including {trca_fees} paid for by its own fees.",
             "Counted twice, as the City lists it, revenues and expenses would both be higher by this amount."),
            tax_grants("15911"),
            ("Property tax the City may pay itself", (PROPERTY_TAX_PAID, 1),
             "City programs budget this for property tax and payments in lieu of it. We left it in. The Parking Authority budgets the most, {parking_realty} (row 18314), "
             "the same amount as in its budget notes (PDF p. 32). Some of the rest may go to the Province for education.",
             "The part that comes back to the City would come out of both revenues and expenses."),
        ],
        "typed_note": "The five figures in blue were typed in, from the City's budget book, its reserve forecast and the Parking Authority's budget notes. "
                      "The last two show what staff recommended. The others are calculated from the Rows sheet.",
        "changes": {1: ["The first version for this year."],
                    2: [CHANGE_FAIR_RENT, CHANGE_GRANT_R18, CHANGE_BOARDS, CHANGE_PLANNING, CHANGE_TERMS, CHANGE_GOOGLE, CHANGE_REVIEW, CHANGE_WHY],
                    3: CHANGE_LEVIES,
                    4: audit_fixes(LEVIES_TO_CAPITAL + WASTE_TO_CAPITAL + CHILDCARE_TO_CAPITAL) + [
                        "On Open items, the note on Toronto Community Housing says which program's budget holds the City's subsidy.",
                        "On Open items, the note on the requested federal money for refugees now takes off the exact amount, {refugee_exact}. Revision 3 took off the rounded {refugee_request}."]},
    },
}
