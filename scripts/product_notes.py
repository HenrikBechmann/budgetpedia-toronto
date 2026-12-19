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

A filter is a dict of columns and the value, or tuple of values, that each must have.
"rule" is the change rule or added entry, as on the Rows sheet. "city_side" is the City's own
Expenses or Revenues, before our changes. Labels are spelled as in the year's own file, and many
of them changed in 2024.

A year can have a revenue line that the others don't. "extra_revenue" gives its name, the line it
comes after, and its note. "surplus_without" adds a line under the operating surplus that leaves
out one line of revenue.

List a revision as published before you edit its year for the next one.

To add a year, copy a block, then check every sentence against that year's page in docs/.
"""

TTC = ("Toronto Transit Commission - Conventional", "Toronto Transit Commission - Wheel Trans")
OTHER_EXPENSES = {"item": "Other Expenses", "type": "expense"}
HOTELS = {"item": ("Motel/Hotel Rent Chg", "Welfar Per Diem Cost"), "type": "expense"}
HOTELS_2023 = {"item": ("Motel/Hotel Rental Charges", "Welfare Per Diem Costs"), "type": "expense"}
PROPERTY_TAX_PAID = {"group_rule": "E10"}, {"item": "Realty Taxes", "type": "expense"}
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
    ("Debt interest", "An estimate: {interest_share} of the City's single line for debt charges."),
    ("Offsets", "Costs recovered from others, supplier discounts and similar items. They reduce expenses."),
]
TRANSFERS = [
    ("To capital", "Operating money used for capital projects, including the Water and Waste surpluses."),
    ("Debt principal", "Repayment of borrowing. An estimate: {principal_share} of the City's line for debt charges."),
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
}
