"""Copy a year's staff positions, split into operating and capital where the City
gives the split.

Usage: export_staff_positions.py YEAR

Reads the City Council agenda items that approve the budget, in data/budget agendas/
      (for 2023, staff's budget notes in data/budget notes/ instead), and the table of
      positions in the year's budget book, in data/budget books/
Writes data/summaries/{year}.staff-positions.csv, one row per sentence about positions, and
      after them a row for each split that a program's budget note gives (BUDGET_NOTES)

A split is copied, never worked out. A program that has no sentence gets the budget book's
total, marked as an estimate. Nothing is written unless every check passes.
"""

import csv
import re
import sys
from collections import Counter
from pathlib import Path

import pypdfium2 as pdfium

sys.path.insert(0, str(Path(__file__).resolve().parent))
from export_summaries import words

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
OUT = DATA / "summaries"
YEARS = range(2019, 2027)
FIELDS = ["year", "row", "program", "kind", "total_positions", "operating_positions",
          "capital_positions", "split", "total_source", "basis", "book_program",
          "book_positions", "difference", "note", "item", "quote", "source_file", "pdf_page"]

# The book's table: PDF pages, right edge of the column of approved positions, where the
# labels end, the column's name, and the printed totals that add to all positions.
BOOK = {
    2019: ((164, 165), 745, 285, "App'd Operating Budget", [57345.2]),
    2020: ((107, 108), 745, 275, "App'd Operating Budget", [57322.2]),
    2021: ((106, 107), 745, 275, "App'd Operating Budget", [57880.2]),
    2022: ((104, 105), 806, 430, "CN App'd Op Budget", [59790.1]),
    2023: ((104, 105), 731, 370, "CN Adopted Budget", [61144.3]),
    2024: ((110, 111), 412, 215, "2024 Total Budget", [59443.3, 3432.6]),
    2025: ((108, 109), 418, 205, "2025 Total Positions", [65554]),
    2026: ((268,), 423, 230, "2026 Total Positions", [67076.5]),
}
# Book lines, and names in sentences, that mean the same program under another name.
SAME = {
    "long term care homes and services": "seniors services and long term care",
    "arena boards": "arena boards of management",
    "chief financial officer and treasurer": "chief financial officer", "theatres": "to live",
    "information and technology": "technology services", "ciso": "chief information security officer",
    "housing secretariat and the housing development": "housing secretariat",
    "housing secretariat and housing development": "housing secretariat",
    "city manager excluding fifa": "city manager",
    "city manager fifa only": "city manager", "city manager services excluding fifa": "city manager",
    "city manager services fifa only": "city manager", "city manager services": "city manager",
    "corporate accounts": "parking tags", "corporate accounts parking tags": "parking tags",
    "non program expenditures parking tags": "parking tags", "parking tag operations": "parking tags",
    "non program": "parking tags", "non program parking tags": "parking tags",
    "police service board": "police services board", "lobbyist": "lobbyist registrar",
    "yonge and dundas square": "yonge dundas square",
    "policy planning finance and admin": "policy planning finance and administration",
    "police services": "police service",
    "transit commission conventional service": "transit commission conventional",
    "transit commission wheel trans service": "transit commission wheel trans",
    "transit expansion division": "transit expansion",
}
# Sentences that don't name their program, by year, page and a few of their own words.
# The name comes from the heading above the sentence.
NAMED_BY_HEADING = {
    (2019, 20, "57.0 "): "CreateTO",
    (2019, 23, "394.0"): "Parking Tags",
    (2019, 26, "407"): "Non-Program",
    (2021, 26, "394"): "Non-Program",
    (2022, 20, "77.0"): "CreateTO",
    (2022, 26, "394"): "Non-Program (Parking Tags)",
    (2023, 1, "87 operating"): "Association of Community Centres",
    (2023, 1, "68 operating"): "Arena Boards of Management",
    (2024, 14, "84.0"): "Office of the Chief Information Security Officer",
    (2025, 10, "96.0"): "Office of the Chief Information Security Officer",
}

WORDS = dict(zip("one two three four five six seven eight nine ten eleven twelve".split(), range(1, 13)))
NUMBER = r"(\d[\d,]*(?:\.\d+)?|" + "|".join(WORDS) + r")"
MENTION = re.compile(r"staff compl[ie]ment", re.I)
# In an agenda, every other use of the word must be accounted for too.
POSITION = re.compile(r"\bpositions?\b|\bFTEs?\b|full[- ]time equi", re.I)
START = re.compile(r"City Council (?:approve|increase|decrease|amend|fund)|The above include|"
                   r"The \d{4} |the \d{4} (?:budgeted |union and non-union )?staff complement")
BREAK = re.compile(r"\.\s+(?=[A-Z0-9])|\s-\s(?=[Tt]he \d{4} )|\d\s+(?=The )")
END = re.compile(r"\.(?=\s|$)|(?<=positions)(?=\s+(?:and a further|-\s|toronto\.ca|\d|[A-Z])|;|, and a further)")

PARKING_START = "Repeat of the {row} {of} this table: the budget book lists {n} positions of this kind once, under Parking Tags."
PARKING_START_2020 = ("Repeat of 394 of the 397 positions in the Non-Program row of this table, which the budget book "
                      "lists once, under Corporate Accounts.")
PARKING = (" The City's 2024 Briefing Note 4 (PDF pp. 1–2) describes parking "
           "tags enforcement and operations as two parts, the Parking Enforcement Unit and the parking tags "
           "revenue, and lists the 394 positions with the unit's budget for 2023 and 2024.")
PARKING_READING = " That the same is true for {year} is our reading."
PARKING_ACTUALS = " The note's 377 (2021) and 338 (2022) are actuals, not budgets."
PARKING_2020 = " The files don't explain the other 3 positions (397 against 394)."


def change(page, program, start, end, total, operating=None, capital=None, note="", on_top=True, kind="change"):
    """One sentence about a change. `on_top` says whether it adds to the program's total as
    the sentence gives it, which is checked against the budget book."""
    return dict(page=page, program=program, start=start, end=end, total=total, operating=operating,
                capital=capital, note=note, on_top=on_top, kind=kind)


TEMP = ("Temporary, for 2019 capital projects. Not counted on top of the program's total: "
        "the item doesn't say whether the total includes them.")


def temp(page, program, count, source="Budget"):
    return dict(change(page, program, f"City Council approve {count}", "capital projects",
                       None, note=TEMP, on_top=False), source=source, capital=count.split()[0])


DOWN = "Negative because these positions leave the program."
# Every sentence about a change in positions, read in the agenda item.
CHANGES = {
    2019: [
        temp(27, "Children's Services", "one net new temporary capital position"),
        temp(29, "Parks, Forestry and Recreation", "four net new temporary capital positions"),
        change(33, "Toronto Fire Services", "City Council approve one new temporary position", "capital project",
               "one", note="Temporary, for a 2019 capital project. Not counted on top of the program's total: "
               "the item doesn't say whether the total includes it.", on_top=False),
        temp(35, "Facilities, Real Estate, Environment and Energy", "seven net new temporary capital positions"),
        temp(36, "Fleet Services", "three new temporary capital positions"),
        temp(38, "Information and Technology", "31 new temporary capital positions"),
        temp(38, "Financial Services", "12.3 net new temporary capital positions"),
        temp(38, "City Clerk's Office", "0.65 net new temporary capital position"),
        temp(3, "Toronto Water", "two net new temporary capital positions", "Water"),
    ],
    2020: [
        change(3, "Parks, Forestry and Recreation", "City Council approve associated increases in the staff complement of 11.3", "table below", "11.3"),
        change(4, "Parks, Forestry and Recreation", "City Council approve associated increases in the staff complement of 17", "in 2020", "17"),
        change(5, "Shelter, Support and Housing Administration", "City Council approve the associated increase in the staff complement of 1.0", "program", "1.0"),
        change(6, "Social Development, Finance and Administration", "City Council increase the 2020 Staff Recommended Operating Budget for Social Development, Finance and Administration by $8.794", "separate service", "87",
               note="Moved from three other programs, which have their own rows."),
        change(6, "Children's Services", "5 positions from the 2020", "Children's Services", "-5", note=DOWN),
        change(6, "Shelter, Support and Housing Administration", "8 positions from the Staff", "Housing Administration", "-8", note=DOWN),
        change(6, "Toronto Employment and Social Services", "74 positions from the Staff", "Social Services", "-74", note=DOWN),
        change(6, "Social Development, Finance and Administration", "City Council approve associated increases in the staff complement of 2 positions", "table below", "2"),
        change(9, "Municipal Licensing and Standards", "City Council approve associated increases in the staff complement of 5.0", "Animal Services", "5.0"),
        change(12, "Fleet Services", "associated increases in the staff complement of 2.0 positions for the FleetShare", "implementation", "2.0"),
        change(12, "Fleet Services", "associated increases in the staff complement of 2.0 positions for the Autonomous", "Tactical Plan", "2.0"),
        change(13, "Office of the Chief Financial Officer and Treasurer", "12 positions from Finance and Administration", "Financial Planning", "12",
               note="Moved between two services of the same program, so the program's total doesn't change.", on_top=False),
        change(13, "Office of the Controller", "18 positions to establish Policy and Strategy", "separate service", "18"),
        change(13, "Office of the Chief Financial Officer and Treasurer", "18 positions from the 2020", "Corporate Finance service", "-18", note=DOWN),
        change(15, "Toronto Lobbyist Registrar", "City Council approve associated decreases in the staff complement of 2.0", "positions", "-2.0", note="Negative because it is a decrease."),
        change(15, "Ombudsman Toronto", "City Council fund $0.170 million", "2 positions", "2",
               note="Already in the program's total: the budget book's total is the same without adding them.", on_top=False),
        change(17, "Association of Community Centres", "City Council approve associated increases in the staff complement of 0.6", "table below", "0.6"),
        change(20, "Toronto Public Library", "City Council approve associated increases in the staff complement of 16", "in 2020", "16"),
        change(20, "Toronto Public Library", "City Council approve the associated increase in the staff complement of 11.0", "Toronto Public Library", "11.0"),
        change(48, "Toronto Public Library", "the associated increase in the staff complement of 11.0", "Toronto Public Library", "11.0", note="Repeat of the sentence on p. 20.", kind="repeat"),
        change(54, "Shelter, Support and Housing Administration", "the associated increase in the staff complement of 1.0", "program", "1.0", note="Repeat of the sentence on p. 5.", kind="repeat"),
    ],
    2021: [
        change(6, "Social Development, Finance and Administration", "City Council increase the 2021 Staff Recommended Operating Budget for Social Development", "temporary staff position", "one", note="Temporary."),
        change(22, "Toronto Public Health", "ongoing base funding of $0.287 million gross, $0 net and 3 permanent positions", "3 permanent positions", "3"),
        change(22, "Toronto Public Health", "one-time funding of $0.230 million gross, $0 net and 2", "2 temporary positions", "2", note="Temporary."),
        change(23, "Toronto Public Library", "associated increases in the staff complement of 4 Full", "Equivalent positions", "4",
               note="Already in the program's total: the budget book's total is the same without adding them.", on_top=False),
        change(63, "Toronto Public Library", "associated increases in the staff complement of 4 Full", "Equivilant positions", "4", note="Repeat of the sentence on p. 23. The spelling is the City's.", kind="repeat"),
    ],
    2022: [
        change(9, "Municipal Licensing and Standards", "City Council amend the 2022 Operating Budget for Municipal Licensing", "7 operating positions", "7", "7"),
        change(23, "Toronto Public Library", "an increase of $115,000 gross and net to add 2", "operating positions", "2", "2"),
        change(26, "Municipal Licensing and Standards", "an increase of $500,00 gross", "7 operating positions", "7", "7", note="Repeat of the sentence on p. 9. The City wrote $500,00 here.", kind="repeat"),
        change(26, "Toronto Public Library", "a increase of $115,000 gross", "operating positions", "2", "2", note="Repeat of the sentence on p. 23.", kind="repeat"),
        change(49, "Municipal Licensing and Standards", "an increase of $500,000 gross and net and 7", "7 operating positions", "7", "7", note="Repeat of the sentence on p. 9, in the motion that made the change.", kind="repeat"),
        change(68, "Toronto Public Library", "$115,000 gross and net to add 2 full time", "operating positions", "2", "2", note="Repeat of the sentence on p. 23, in the motion that made the change.", kind="repeat"),
    ],
    2023: [],
    2024: [
        change(8, "Municipal Licensing and Standards", "increase of $0.854 million gross and $0 net, and 9.0", "RentSafeTO team", "9.0", "9.0"),
        change(11, "Housing Secretariat", "increase of $0.933 million gross and net, and 5.0", "operating positions", "5.0", "5.0"),
        change(16, "City Manager's Office", "increase of $0.440 million gross and net, and 1.0", "operating position", "1.0", "1.0"),
        change(22, "Toronto Public Library", "increase of $0.241 million gross and net, and 6.0", "operating positions", "6.0", "6.0"),
    ],
    2025: [
        change(2, "Parks, Forestry and Recreation", "City Council increase the 2025 Operating Budget for Parks, Forestry and Recreation by $0.29", "permanent staff positions", "two"),
        change(2, "Social Development, Finance and Administration", "City Council increase the 2025 Operating Budget for Social Development, Finance and Administration by $0.127", "one new FTE", "one"),
        change(4, "Parks, Forestry and Recreation", "An increase the 2025 Operating Budget for Parks, Forestry and Recreation by $0.29", "permanent staff positions", "two", note="Repeat of the sentence on p. 2.", kind="repeat"),
        change(5, "Social Development, Finance and Administration", "An increase to the 2025 Operating Budget for Social Development, Finance and Administration by $0.127", "one new FTE", "one", note="Repeat of the sentence on p. 2.", kind="repeat"),
        change(7, "Municipal Licensing and Standards", "$1.368 million gross and $0 net and 10.0", "operating positions", "10.0", "10.0"),
        change(30, "Environment, Climate and Forestry", "City Council increase the 2025 Operating Budget for Environment, Climate and Forestry by $0.29", "permanent staff positions", "two", note="Repeat of the sentence on p. 2, which names Parks, Forestry and Recreation instead.", kind="repeat"),
        change(30, "Social Development, Finance and Administration", "City Council increase the 2025 Operating Budget for Social Development, Finance and Administration by $0.127", "one new FTE", "one", note="Repeat of the sentence on p. 2.", kind="repeat"),
    ],
    2026: [
        change(3, "Municipal Licensing and Standards", "City Council increase the 2026 Operating Budget for Municipal Licensing and Standards by $0.355", "permanent staff positions", "three"),
        change(10, "Municipal Licensing and Standards", "City Council increase the 2026 Operating Budget for Municipal Licensing and Standards by $0.355", "permanent staff positions", "three", note="Repeat of the sentence on p. 3.", kind="repeat"),
        change(36, "Municipal Licensing and Standards", "City Council increase the 2026 Operating Budget for Municipal Licensing and Standards by $0.355", "permanent staff positions", "three", note="Repeat of the sentence on p. 3, in the motion that made the change.", kind="repeat"),
    ],
}

# Uses of the words that aren't rows: page (None for any), the words around the use, reason.
TERM = "how long the temporary positions in a row may last"
TITLE = "title of a briefing note"
LOST = "a motion that was lost, or that a later motion replaced"
PROSE = "no number of positions"
LEFT_OUT = {
    2019: [(None, "the duration for each temporary position", TERM), (None, "the duration for the temporary position", TERM),
           (None, "the duration for this position", TERM),
           (66, "to add 2.5 positions for the expansion of the Tenant Hotline", LOST)],
    2020: [(12, "associated increases in the staff complement for the following", "introduces the two rows after it"),
           (None, "Gross Revenue Net Positions Net Positions", "headings of a table"),
           (42, "Paramedic Staff Complement", TITLE)],
    2021: [],
    2022: [(18, "competitive position", "another meaning of the word"),
           (45, "New Positions Supporting the Emotion-Centred", TITLE),
           (46, "Filled, Vacant and Temporary Positions", TITLE),
           (53, "to add 2 full time positions in 2022", LOST),
           (63, "to hire 1.0 Full Time Equivalent Director", LOST),
           (63, "1.4 Full Time Equivalent on-site", LOST)],
    2023: [(9, "right-sizing staff complement", PROSE), (3, "recruitment of the approved staff complement", PROSE),
           (18, "addition to staff complement of 17 new positions",
            "describes part of the program's total, in a paragraph about the year's priorities"),
           (9, "supplement the existing staff complement", PROSE), (12, "return to full staff complement", PROSE),
           (13, "return to full staff complement", PROSE), (7, "current staff complement has not changed", PROSE),
           (11, "reflect the full staff complement", PROSE), (12, "reflect the full staff complement", PROSE),
           (9, "Returning budget to full staff complement", PROSE),
           (9, "reducing full time staff complement", PROSE)],
    2024: [],
    2025: [(31, "have been very clear about their position", "another meaning of the word")],
    2026: [],
}

# 2023: why the budget book differs from staff's recommended total. The words must be in the
# agenda item that decided the budget (2023.MPB4.1), on the page given.
BILL = "for the Implementation of Bill 109, the More Homes for Everyone Act, 2022"
DECIDED_2023 = {
    "water": (15, 5, f"addition of 15 positions {BILL}"),
    "parks forestry and recreation": (24, 8, f"addition of 24 positions {BILL}"),
    "social development finance and administration": (1, 9, "1 full time temporary position to reflect time-limited funding"),
    "city planning": (74, 10, f"addition of 74 positions {BILL}"),
    "engineering and construction services": (5, 11, f"addition of 5 positions {BILL}"),
    "municipal licensing and standards": (8, 11, "8 full-time equivalent new operating positions within the RentSafeTO program"),
    "building": (9, 12, f"addition of 9 positions {BILL}"),
    "transportation services": (19, 13, f"addition of 19 positions {BILL}"),
    "legal services": (4, 17, f"addition of 4 positions {BILL}"),
}
# What an agenda item says about a difference that it doesn't put in positions.
HINTS = {
    (2024, "municipal licensing and standards"): (8, "by $0.75 million to hire By-law Officers"),
}
# Differences with a probable explanation, which is our inference: the difference and the note.
PROBABLE = {
    (2021, "paramedic services"): (-87, "Difference from the budget book: -87, with a probable explanation. The "
        "program's own pages in the book print both figures: 1,638.3, up 32.0 (PDF p. 266), and 1,725.3, up 119.0 "
        "(p. 265; also pp. 260 and 268). The lower one is probably from before Council added $10.1 million for four "
        "strategies (agenda item, p. 8). The City doesn't say so. The book's gross budget and revenue are each $10.1 "
        "million higher than the agenda item's, so the item's figures are probably from before the addition. The item "
        "also says that Council approved the program's budget \"as amended\" by the addition, which points the other "
        "way."),
}
# The evidence that notes cite without quoting it: year, file, PDF page, words that must be there.
BRIEFING = "budget notes/2024.Briefing Note 4 *.pdf"
CITED = [
    *((year, BRIEFING, page, text) for year in range(2020, 2027) for page, text in (
        (1, "Parking Tags Enforcement and Operations consists of two main program areas: Toronto Police Services "
            'Parking Enforcement Unit Budget ("TPSPEU") and Parking Tags Revenue.'),
        (2, "Positions 377.0 338.0 394.0 394.0 394.0 394.0"))),
    (2021, "budget books/2021*.pdf", 260, "Approved Positions 1,725.3"),
    (2021, "budget books/2021*.pdf", 265, "Approved Positions 1,520.3 1,606.3 1,606.3 1,725.3 1,725.3 119.0"),
    (2021, "budget books/2021*.pdf", 266, "Approved Positions 1,520.3 1,606.3 1,606.3 1,638.3 32.0"),
    (2021, "budget books/2021*.pdf", 268, "Approved Positions 1,725.3"),
    (2021, "budget books/2021*.pdf", 265, "Total Revenues 149,711.2 162,812.4 161,989.2 176,505.2"),
    (2021, "budget books/2021*.pdf", 265, "Total Gross Expenditures 232,718.5 251,745.8 252,068.2 272,862.9"),
    (2021, "budget agendas/2021.Budget.*", 8, "four strategies in 2021, resulting in an increase of $10.1 million gross"),
    (2021, "budget agendas/2021.Budget.*", 8, "as amended by Part 50 above, the 2021 Operating Budget for Toronto Paramedic "
        "Services of $262.732 million gross, $166.374 million revenue"),
    (2023, "budget agendas/2023.Budget.*", 21, "City Planning $6.487 74"),
    (2023, "budget agendas/2023.Budget.*", 22, "Engineering and Construction Services $0.755 5 Transportation Services "
        "$1.729 19 Toronto Building $0.694 9 Parks, Forestry and Recreation $2.069 24 Legal Services $0.740 4 "
        "Toronto Water $1.674 15 Total $14.148 150"),
]

# The City's own split for a program-year that the agenda item and the budget book give only as a total, from the
# program's budget note (cbrief-042, item 1). Each becomes a row of kind "budget note", after the others, so that
# no row number changes. These rows aren't added up: the program's other row already counts its positions.
# Others give the split after changes that the agenda item makes, where the item's own split is from before them
# (cbrief-051). Their total must be the budget book's.
# For the TTC in 2022 the note gives operating positions only, for the two lines together.
NOTE_2020_SW = ("Staff's version of the budget note, from before Council's decision. Its total is the same as the "
                "budget book's approved figure, 1,128.3.")
NOTE_TTC_2022 = ("The 2023 budget note's figure for the 2022 Budget, for the TTC as a whole: it gives operating positions "
                 "only (its footnote: \"YoY comparison based on approved positions\"). The budget book's two TTC lines add "
                 "to 16,467.1 positions, so about 2,626 of them are probably capital positions. The note gives no 2022 split "
                 "between the two lines.")
BUDGET_NOTES = {
    2020: [
        dict(program="Solid Waste Management Services", total=1128.3, op=1077.9, cap=50.4, page=6, basis="recommended",
             file="2020.Solid Waste Management Services.900a-SWMS-2020-Public-Book-V2.pdf", note=NOTE_2020_SW,
             quote="City Council approve the 2020 staff complement for Solid Waste Management Services of 1,128.3 "
                   "positions, comprising 50.4 capital positions and 1,077.9 operating positions"),
        dict(program="Toronto Parking Authority", total=326.5, op=326.5, cap=0.0, page=5,
             file="2020.Toronto Parking Authority.974f-TPA-2020-Public-Book-V3.pdf",
             quote="City Council approve the 2020 staff complement for Toronto Parking Authority of 326.5 operating positions"),
        dict(program="Toronto Water", total=1820.3, op=1725.3, cap=95.0, page=5,
             file="2020.Toronto Water.904f-TW-2020-Public-Book-V2.pdf",
             quote="City Council approve the 2020 staff complement of 1,820.3 positions, comprising of 95 capital "
                   "positions and 1,725.3 operating positions"),
        dict(program="Children's Services", total=1074.8, op=1074.8, cap=0.0, page=4,
             file="2020.Children's Services.8f8c-CS-2020-PUBLIC-BOOK-BN.pdf",
             quote="City Council approve the 2020 staff complement for Children's Services of 1,074.8 "
                   "positions, all of which are operating positions"),
        dict(program="Fleet Services", total=208.0, op=205.0, cap=3.0, page=4,
             file="2020.Fleet Services.9772-2020-Public-Book-Fleet-V1.pdf",
             quote="City Council approve the 2020 staff complement for Fleet of 208 positions, comprising 3 "
                   "capital positions and 205 operating positions"),
        dict(program="Municipal Licensing and Standards", total=538.5, op=538.5, cap=0.0, page=5,
             file="2020.Municipal Licensing and Standards.8fb0-MLS-2020-Public-Book-V3.pdf",
             quote="City Council approve the 2020 staff complement for Municipal Licensing & Services of "
                   "538.5 operating positions"),
        dict(program="Office of the Chief Financial Officer and Treasurer", total=112.0, op=106.0, cap=6.0, page=4,
             file="2020.Office of the Chief Financial Officer and Treasurer.9754-2020-Public-Book-CFO-V1.pdf",
             quote="City Council approve the 2020 staff complement for Office of the Chief Financial Officer"
                   " & Treasurer of 112.0 positions, comprising 6.0 capital positions and 106.0 operating "
                   "positions"),
        dict(program="Office of the Controller", total=693.0, op=658.0, cap=35.0, page=4,
             file="2020.Office of the Controller.9783-2020-Public-Book-Controller-V1.pdf",
             quote="City Council approve the 2020 staff complement for Office of the Controller of 693 "
                   "positions, comprising 35 capital positions and 658 operating positions"),
        dict(program="Parks, Forestry and Recreation", total=4639.1, op=4481.2, cap=157.9, page=5,
             file="2020.Parks, Forestry and Recreation.96ca-PFR-2020-Public-Book-V1.pdf",
             quote="City Council approve the 2020 staff complement for Parks, Forestry & Recreation of "
                   "4,639.1 positions, comprising 157.9 capital positions and 4,481.2 full time equivalent "
                   "operating positions"),
        dict(program="Shelter, Support and Housing Administration", total=960.6, op=919.6, cap=41.0, page=5,
             file="2020.Shelter, Support and Housing Administration.8f5a-SSHA-PUBLIC-BOOK-BN.pdf",
             quote="City Council approve the 2020 staff complement for Shelter, Support and Housing "
                   "Administration of 960.6 positions, comprising 41.0 capital positions and 919.6 operating"
                   " positions"),
        dict(program="Social Development, Finance and Administration", total=259.0, op=259.0, cap=0.0, page=4,
             file="2020.Social Development, Finance and Administration.8f3c-SDFA-2020-Public-Books.pdf",
             quote="City Council approve the 2020 staff complement for SDFA of 259.0 positions, comprising "
                   "259.0 operating positions"),
        dict(program="Toronto Employment and Social Services", total=1801.5, op=1790.5, cap=11.0, page=4,
             file="2020.Toronto Employment and Social Services.9783-TESS_2020-PUBLIC-BOOK-BN.pdf",
             quote="City Council approved the 2020 staff complement for Toronto Employment & Social Services"
                   " of 1,801.5 positions, comprising 11.0 capital positions and 1,790.5 operating positions"),
        dict(program="Toronto Public Library", total=1769.8, op=1764.8, cap=5.0, page=4,
             file="2020.Toronto Public Library.8ffa-TPL-2020-Public-Book-V1.pdf",
             quote="City Council approved the 2020 staff complement for Toronto Public Library of 1,769.8 "
                   "positions, comprising of 5.0 capital positions and 1,764.8 operating positions"),
    ],
    2021: [
        dict(program="Solid Waste Management Services", total=1125.3, op=1077.7, cap=47.6, page=9,
             file="2021.Solid Waste Management Services.96e1-SWM-2021-Public-Book.pdf",
             quote="City Council approve the 2021 staff complement for Solid Waste Management Services of 1,125.3 "
                   "positions comprised of 47.6 capital position and 1,077.7 operating positions"),
        dict(program="Toronto Parking Authority", total=326.5, op=326.5, cap=0.0, page=6,
             file="2021.Toronto Parking Authority.8f03-TPA-2021-Public-Book.pdf",
             quote="City Council approve the 2021 staff complement for Toronto Parking Authority of 326.5 operating positions"),
        dict(program="Toronto Water", total=1841.3, op=1725.3, cap=116.0, page=7,
             file="2021.Toronto Water.96f5-TW-2021-Public-Book.pdf",
             quote="City Council approve the 2021 staff complement for Toronto Water of 1,841.3 positions comprised of "
                   "116.0 capital position and 1,725.3 operating positions"),
        dict(program="Social Development, Finance and Administration", total=283.0, op=272.0, cap=11.0, page=7,
             file="2021.Social Development, Finance and Administration.96e4-2021-Public-Book-SDFA-V1.pdf",
             quote="City Council approve the 2021 staff complement for Social Development, Finance and "
                   "Administration of 283.0 positions comprised of 11.0 capital positions and 272.0 "
                   "operating positions"),
        dict(program="Toronto Paramedic Services", total=1725.3, op=1722.3, cap=3.0, page=7,
             file="2021.Toronto Paramedic Services.8f0e-2021-Public-Book-TPS-V1.pdf",
             quote="City Council approve the 2021 staff complement for Toronto Paramedic Services of 1,725.3"
                   " positions comprised of 3.0 capital positions and 1,722.3 operating positions"),
        dict(program="Toronto Public Health", total=2412.6, op=2408.6, cap=4.0, page=9,
             file="2021.Toronto Public Health.98fa-2021-Public-Book-TPH-V1.pdf",
             quote="City Council approve the 2021 staff complement for Toronto Public Health of 2,412.6 "
                   "positions comprised of 4.0 capital positions and 2,408.6 operating positions"),
    ],
    2022: [
        dict(program="Toronto Transit Commission", total=None, op=13841.0, cap=None, page=11,
             file="2023.Toronto Transit Commission.backgroundfile-231069.pdf", note=NOTE_TTC_2022,
             quote="Approved Operating Positions** 12,838 13,841"),
    ],
}


def note_rows(year, problems, check=True):
    """The year's rows from budget notes. With check, the quote and its figures must be on the page cited."""
    rows = []
    for n in BUDGET_NOTES.get(year, []):
        path = DATA / "budget notes" / n["file"]
        if check:
            if not path.exists():
                problems.append(f"budget note missing: {n['file']}")
                continue
            page = tight(pdfium.PdfDocument(path)[n["page"] - 1].get_textpage().get_text_range())
            if tight(n["quote"]) not in page:
                problems.append(f"{n['file']} p. {n['page']}: quote not found: {n['quote'][:80]}")
            said = {number(x) for x in re.findall(r"(?<![\w.])" + NUMBER + r"(?![\w])", n["quote"])}
            for value in (n["total"], n["op"], n["cap"]):
                if value and value not in said:
                    problems.append(f"{n['file']} p. {n['page']}: {value} isn't in the quote")
        split = ("operating only" if n["total"] is None else "all operating" if n["op"] == n["total"] else "stated")
        rows.append(dict(program=n["program"], kind="budget note", total=n["total"], op=n["op"], cap=n["cap"], split=split,
                         total_source="" if n["total"] is None else "stated", basis=n.get("basis", "approved"),
                         notes=[n["note"]] if n.get("note") else [], item="", quote=n["quote"], page=n["page"],
                         file=str(path.relative_to(ROOT)), on_top=False))
    return rows


def tight(text):
    return re.sub(r"\s+", "", text.replace("\ufffe", "-").replace("’", "'"))


def number(text):
    if text is None:
        return None
    sign = -1 if text.startswith("-") else 1
    text = text.lstrip("-").replace(",", "")
    return sign * float(WORDS.get(text, text))


def show(value):
    """Whole or decimal, without float noise."""
    return "" if value is None else f"{round(value, 2) + 0:g}" if abs(value) < 1e5 else str(round(value, 2))


def key(name):
    """A program's name without the parts that vary between documents."""
    name = name.lower().replace("’", "'").replace("&", " and ").replace("'s", "")
    name = re.sub(r"\boffice of\b|\boffice\b|\btoronto\b|\bthe\b|\bassociation of\b", " ", re.sub(r"[^a-z0-9 ]+", " ", name))
    name = re.sub(r"\band (?=and\b)", "", " ".join(name.split()))
    return SAME.get(name, name)


class Source:
    """One PDF as a single text, without the browser's headers, that knows its pages."""

    def __init__(self, path):
        self.path, self.text, self.starts, self.raw = path, "", [], {}
        doc = pdfium.PdfDocument(path)
        for n in range(1, len(doc) + 1):
            raw = doc[n - 1].get_textpage().get_text_range()
            self.raw[n] = tight(raw)
            body = re.sub(r"\d+/\d+/\d+, \d+:\d+ [AP]M\s+Agenda Item History - \S+", "", raw)
            body = re.sub(r"https://secure\.toronto\.ca/\S+(\s+\d+/\d+)?", "", body)
            self.starts.append((len(self.text), n))
            self.text += re.sub(r"\s+", " ", body.replace("\ufffe", "-")) + " "
        item = re.search(r"Agenda Item History - (\S+)\.pdf$", path.name)
        self.item = item[1] if item else ""

    def page(self, at):
        return [n for start, n in self.starts if start <= at][-1]

    def on_page(self, quote, page):
        """Word for word on its page, or across that page and the next."""
        if tight(quote) in self.raw[page]:
            return True
        first, rest = tight(quote), self.raw.get(page + 1, "")
        return any(first[:i] in self.raw[page] and first[i:] in rest for i in range(15, len(first) - 4)
                   if first[i:i + 5] in rest)


def sources(year):
    agendas = {"Budget": f"{year}.Budget.*"}
    if year == 2019:
        agendas |= {k: f"2019.{k}*" for k in ("Water", "Waste", "Parking")}
    if year == 2023:
        return {p.name: Source(p) for p in sorted((DATA / "budget notes").glob("2023.*.pdf"))}
    found = {}
    for name, pattern in agendas.items():
        paths = list((DATA / "budget agendas").glob(pattern))
        if len(paths) != 1:
            sys.exit(f"Expected one file for {pattern}, found {len(paths)}. Nothing was written.")
        found[name] = Source(paths[0])
    return found


def left_out(year, src, m, page):
    """Why this use of the words isn't a row, if it's on the list."""
    for p, mark, why in LEFT_OUT[year]:
        at = src.text.rfind(mark, max(0, m.end() - len(mark)), m.start() + len(mark))
        if p in (None, page) and 0 <= at <= m.start() and m.end() <= at + len(mark):
            return why
    return None


def read_totals(year, src, problems, skipped):
    """Rows for the sentences that give a program's staff complement."""
    rows, changes = [], []
    for c in CHANGES[year]:
        if src.path.name.split(".")[1].split(" ")[0] != c.get("source", "Budget"):
            continue
        at = [m.start() for m in re.finditer(re.escape(c["start"]).replace("'", "['’]"), src.text) if src.page(m.start()) == c["page"]]
        stop = src.text.find(c["end"], at[0] + len(c["start"]) - len(c["end"])) if at else -1
        if len(at) != 1 or stop < 0:
            problems.append(f"p. {c['page']}: expected one '{c['start'][:60]}…', found {len(at)}")
            continue
        changes.append((at[0], stop + len(c["end"]), c))
    spans = [(a, b) for a, b, _ in changes]
    for a, b, c in changes:
        cap, op = number(c["capital"]), number(c["operating"])
        total = number(c["total"]) if c["total"] else cap
        rows.append(dict(at=a, program=c["program"], kind=c["kind"], total=total, op=op, cap=cap,
                         split="all operating" if op is not None else "stated" if cap is not None else "not stated",
                         total_source="stated", quote=src.text[a:b], notes=[c["note"]] if c["note"] else [],
                         on_top=c["on_top"] and c["kind"] == "change"))
        if op is not None:
            rows[-1]["cap"] = 0.0
    for m in MENTION.finditer(src.text):
        if any(a <= m.start() < b for a, b in spans):
            continue
        page = src.page(m.start())
        reason = left_out(year, src, m, page)
        if reason:
            skipped.append((src.path.name, page, src.text[m.start() - 40:m.end() + 40], reason))
            continue
        row = parse(year, src, m, page)
        if row is None:
            problems.append(f"{src.path.name} p. {page}: can't read '{src.text[m.start() - 60:m.end() + 140]}'")
            continue
        rows.append(row)
        spans.append((row["at"], row["at"] + len(row["quote"])))
    if year != 2023:
        for m in POSITION.finditer(src.text):
            if any(a <= m.start() < b for a, b in spans):
                continue
            page = src.page(m.start())
            reason = left_out(year, src, m, page)
            if reason:
                skipped.append((src.path.name, page, src.text[max(0, m.start() - 40):m.end() + 40], reason))
            else:
                problems.append(f"{src.path.name} p. {page}: unexplained '{src.text[max(0, m.start() - 110):m.end() + 60]}'")
    return rows


def parse(year, src, m, page):
    before = src.text[max(0, m.start() - 900):m.start()]
    starts = [s.start() for s in START.finditer(before + "staff complement") if not BREAK.search(before[s.start():])]
    if not starts:
        return None
    # A capital T starts its own sentence. Otherwise the sentence goes back to "City Council approve".
    own = [s for s in starts if before[s:s + 4] == "The "]
    begin = m.start() - len(before) + (own[-1] if own else starts[0])
    end = END.search(src.text, m.end())
    if not end or end.start() - m.start() > 420:
        return None
    quote, clause = src.text[begin:end.start()], src.text[m.start():end.start()]

    def find(pattern):
        hit = re.search(pattern, clause)
        return number(hit[1]) if hit else None

    op = find(NUMBER + r" (?:full[- ]time equivalent )?operating")
    cap = find(NUMBER + r" capital")
    total = find(r"(?:of|is|for|comprising|complement) " + NUMBER + r" (?:permanent )?(?:staff )?positions")
    if cap is None and op is not None and re.search(r"complement (?:for .+? )?of " + NUMBER + r" operating positions", clause):
        total = op  # parts that come after it are kinds of operating position
    if total is None:
        total = find(r"(?:comprised of|consists of) " + NUMBER + r" positions")
    every = re.search(r"all of which are operating|entirely (?:comprised |composed )?of (?:only )?(?:\S+ )?operating|"
                      r"(?:comprised|composed) entirely of", clause)
    source = "stated"
    if every and op is None:
        op = total
    if op is not None and cap is None and (total is None or abs(total - op) < 0.005):
        split, total, cap = "all operating", op, 0.0
    elif op is not None or cap is not None:
        split = "stated"
        if total is None:
            total, source = (op or 0) + (cap or 0), "sum"
    else:
        split = "not stated"
    if total is None:
        return None
    program = next((name for (y, p, mark), name in NAMED_BY_HEADING.items() if (y, p) == (year, page) and mark in clause), None)
    notes = []
    if program:
        notes.append("The sentence doesn't name the program. The name is from the heading above it.")
    else:
        hit = re.search(r"complement for (?:the )?(.+?),? (?:of (?=\d|one|positions)|is |are |compris\w+|consists? |composed )", clause) \
            or re.search(r"service levels for (?:the )?(.+?),? (?:as outlined|as detailed|and associated|outlined|on pages)", quote) \
            or re.search(r"positions(?:, which includes [^,]+,)? for (?:the )?(.+?)(?:, (?:comprising|consistent)|$)", clause) \
            or re.search(r"Operating Budget for (?:the )?(.+?) and associated staff", quote) \
            or re.search(r"approve the \d{4} (.+?) staff complement of", quote)
        if not hit:
            return None
        program = hit[1].replace("- ", "-") if "Long- Term" in hit[1] else hit[1]
    if source == "sum":
        notes.append("The sentence leaves out the total. This one is the two parts added.")
    elif split == "stated" and abs((op or 0) + (cap or 0) - total) > 0.05:
        notes.append(f"FLAG: the parts add to {show((op or 0) + (cap or 0))}, not the printed {show(total)}. Copied as published.")
    return dict(at=begin, program=program, kind="total", total=total, op=op, cap=cap, split=split,
                total_source=source, quote=quote, notes=notes, on_top=False)


def read_book(year, problems):
    """The book's lines: label, approved positions, the line as printed, PDF page."""
    pages, right, edge, column, printed = BOOK[year]
    path = next((DATA / "budget books").glob(f"{year}*.pdf"))
    doc = pdfium.PdfDocument(path)
    wide = doc[pages[0] - 1].get_size()[0] > 900
    lines, totals, pending = [], [], ""
    for n in pages:
        rows = []
        for w in sorted(words(doc[n - 1]), key=lambda w: w[2]):
            if not rows or abs(w[2] - rows[-1][0]) > (5.5 if wide else 3):
                rows.append((w[2], []))
            rows[-1][1].append(w)
        for _, cells in rows:
            cells.sort()
            label = " ".join(w[3] for w in cells if w[1] < edge + 10 and w[3] != ",")
            value = "".join(w[3] for w in cells if w[0] > right - (58 if wide else 32) and w[1] < right + 6)
            value = value.replace(",", "")
            if label.startswith("TOTAL") and not value:
                pending = label
                continue
            if not label or not re.fullmatch(r"\d+(\.\d)?", value):
                continue
            if pending:
                label, pending = f"{pending} {label}", ""
            label = label.replace("31 1 Toronto", "311 Toronto")
            if re.match(r"\d{4} City of|\(1\)|.*Budget Summary", label):
                continue
            line = re.sub(r"\s+,\s*", ",", " ".join(w[3] for w in cells))
            if label == "TOTAL - CORPORATE ACCOUNTS" and year in (2019, 2020):
                label = "Corporate Accounts"
            elif re.match(r"TOTAL|Sub-Total", label):
                totals.append((label, float(value)))
                continue
            lines.append(dict(label=label, value=float(value), line=line, page=n, words=[w[3] for w in cells]))
    whole = all(line["value"] == int(line["value"]) for line in lines)
    missing = [t for t in printed if not any(abs(t - v) < 0.01 for _, v in totals)]
    if missing:
        problems.append(f"book: printed totals {missing} not found among {totals[-4:]}")
    gap = sum(line["value"] for line in lines) - sum(printed)
    if abs(gap) > (0.5 * len(lines) ** 0.5 if whole else 0.5):
        problems.append(f"book: the lines add to {gap:+.1f} against the printed total")
    print(f"Book: {len(lines)} lines add to {sum(l['value'] for l in lines):,.1f}; printed {sum(printed):,.1f}")
    return path, column, lines


def build(year, problems, skipped):
    rows = []
    for src in sources(year).values():
        for row in sorted(read_totals(year, src, problems, skipped), key=lambda r: r["at"]):
            page = src.page(row["at"])
            row.update(page=page, file=str(src.path.relative_to(ROOT)), item=src.item)
            if not src.on_page(row["quote"], page):
                problems.append(f"{src.path.name} p. {page}: quote not found: {row['quote'][:80]}")
            said = {number(x) for x in re.findall(r"(?<![\w.])" + NUMBER + r"(?![\w])", row["quote"])}
            for value in (row["total"] if row["total_source"] == "stated" else None, row["op"], row["cap"]):
                if value and not any(x == abs(value) for x in said):
                    problems.append(f"{src.path.name} p. {page}: {value} isn't in the quote {row['quote'][-80:]}")
            rows.append(row)
    return rows


def tidy(year, rows):
    """Mark the second mention of the parking positions, and split the Bill 109 sentence."""
    tags = [r for r in rows if r["kind"] == "total" and key(r["program"]) == "parking tags"]
    main = max(tags, key=lambda r: r["total"]) if tags else None
    for row in rows:
        if row["kind"] != "total":
            continue
        if main and row is not main and (key(row["program"]) == "parking tags" or "arking Enforcement" in row["program"]):
            row["kind"] = "repeat"
            if year == 2019:
                row["notes"].append("Repeat: these 394 are part of the 407 in the Non-Program row, with 13 for the Chief Transformation Office.")
            else:
                if year == 2020:
                    if main["total"] != 397 or main["program"] != "Non-Program":
                        sys.exit("The 2020 parking note needs a Non-Program row of 397 positions")
                    start = PARKING_START_2020
                else:
                    # In 2021 the row is called only "Non-Program", so name it.
                    name = "positions in the Non-Program row" if main["program"] == "Non-Program" else "Parking Tags positions"
                    start = PARKING_START.format(row=name, of="of" if main["program"] == "Non-Program" else "in", n=show(main["total"]))
                row["notes"].append(start + PARKING
                                    + (PARKING_READING.format(year=year) if year not in (2023, 2024) else "")
                                    + (PARKING_ACTUALS if year in (2021, 2022) else "")
                                    + (PARKING_2020 if year == 2020 else ""))
    if year == 2023:
        tag = main
        rows.insert(rows.index(tag) + 1, dict(tag, program="Implementation of Bill 109 (several programs)", kind="change",
                    total=150.0, op=150.0, cap=0.0, on_top=False, notes=[
                        "The same sentence as the row above. Council moved these 150 to seven programs (2023.MPB4.1, "
                        "pp. 21–22), and the budget book counts them there."]))


def splits(every):
    """For each program, the years that give a split: year -> (capital, total)."""
    found = {}
    for year, rows in every.items():
        for r in rows:
            if r["kind"] in ("total", "budget note") and r["split"] in ("stated", "all operating"):
                found.setdefault(key(r["program"]), {})[year] = (r["cap"] or 0, r["total"])
    return found


def named(year):
    """A year whose figures a note cites. 2023's are staff's, not Council's."""
    return f"{year} (staff's recommended figures)" if year == 2023 else str(year)


def capital_note(year, k, known):
    """What a reader should know about capital positions in a total with no split."""
    opening = "May include capital positions."
    years = known.get(k)
    if not years:
        if k in ("city council", "mayor"):
            who = "the councillors" if k == "city council" else "the Mayor"
            return f"{opening} Probably none: the number is that of {who}, though no year from 2019 to 2026 gives a split."
        return f"{opening} No year from 2019 to 2026 gives a split, so we can't say how many."
    near = min(years, key=lambda y: (abs(y - year), y))
    capital, total = years[near]
    share = capital / total
    # The cut-offs are ours: "few or none" is under 1% capital positions, "some" is from 1% to under 5%,
    # and "many" is 5% or more. The note gives the figures, so a reader can judge for themselves.
    odds = ("Probably few or none" if share < 0.01 else "Probably some" if share < 0.05
            else "Probably many, so this overstates operating positions")
    if k.startswith("transit commission "):
        # One of the TTC's two lines. Later years give a split only for the two together, so give both.
        # If two years are equally near, take the later one.
        whole = known["transit commission"]
        close = min(whole, key=lambda y: (abs(y - year), -y))
        return (f"{opening} {odds}: {named(near)}, the last year with a split for each TTC line, has {capital:,g} capital "
                f"positions out of {total:,g} for this one. For the TTC as a whole, {named(close)} has "
                f"{whole[close][0]:,g} out of {whole[close][1]:,g}.")
    return f"{opening} {odds}: the nearest year with a split, {named(near)}, has {capital:,g} capital positions out of {total:,g}."


def main(year):
    problems, skipped = [], []
    rows = build(year, problems, skipped)
    if problems:
        sys.exit("\n".join(problems[:40]) + f"\n{len(problems)} problems. Nothing was written.")
    tidy(year, rows)
    notes_ = note_rows(year, problems)
    every = {year: rows + notes_}
    for other in YEARS:
        if other != year:
            every[other] = build(other, problems, [])
            if not problems:
                tidy(other, every[other])
                every[other] += note_rows(other, problems, check=False)
    known = splits(every)
    path, column, lines = read_book(year, problems)

    # Match the book's lines to the totals.
    totals = {}
    for row in rows:
        if row["kind"] == "total":
            k = key(row["program"])
            if k in totals:
                problems.append(f"two totals for {row['program']}")
            totals[k] = row
    matched, alone = {}, []
    for line in lines:
        k = key(line["label"])
        if k not in totals and k.startswith("transit commission") and "transit commission" in totals:
            k = "transit commission"
        if k in totals:
            matched.setdefault(k, []).append(line)
        else:
            alone.append((k, line))
    gaps = []
    for k, row in totals.items():
        if k not in matched:
            row["notes"].append("The budget book's table has no line for this program.")
            gaps.append((row["program"], row["total"], None, "not in the book"))
            continue
        row["book"] = " + ".join(l["label"] for l in matched[k])
        row["book_value"] = sum(l["value"] for l in matched[k])
        gap = row["total"] - row["book_value"]
        row["gap"] = gap
        added = sum(r["total"] for r in rows if r["on_top"] and key(r["program"]) == k)
        source = "the changes in this item"
        if year == 2023 and k in DECIDED_2023:
            added, page, text = DECIDED_2023[k]
            source = f"those that Council added (2023.MPB4.1, p. {page}: \"{text}\")"
        left = gap + added
        if added:
            row["notes"].append(f"The budget book has {row['book_value']:,g}. Adding {source}, {added:+g}, "
                                + ("gives the same figure." if abs(left) < 0.05 else f"leaves a difference of {left:+.2f}."))
        probable = PROBABLE.get((year, k))
        if probable:
            if abs(left - probable[0]) > 0.05:
                problems.append(f"{row['program']}: the note explains {probable[0]}, but the difference is {left:+.1f}")
            row["notes"].append(probable[1])
        elif abs(left) > 0.5:
            text = f"Unexplained difference from the budget book: {left:+.1f}."
            if (year, k) in HINTS:
                page, words_ = HINTS[year, k]
                text += f" The item raises this budget without saying how many positions (p. {page}: \"{words_}\"), which may be the reason."
            row["notes"].append(text)
        if abs(gap) > 0.5:
            gaps.append((row["program"], row["total"], row["book_value"], "explained" if abs(left) <= 0.5
                         else f"{left:+.1f} {'probably explained' if probable else 'unexplained'}"))
    check_quotes_2023_and_hints(year, problems)
    check_cited(year, problems)

    for row in rows:
        if row["split"] == "not stated":
            row["notes"].append(capital_note(year, key(row["program"]), known) if row["kind"] == "total"
                                else "May include capital positions: the sentence doesn't say which kind these are.")
        if year == 2023:
            row["notes"].append("Staff's recommended figure, from before Council's decision.")
    book_words = {n: tight(pdfium.PdfDocument(path)[n - 1].get_textpage().get_text_range()) for n in BOOK[year][0]}
    for k, line in alone:
        if any(tight(w) not in book_words[line["page"]] for w in line["words"]):
            problems.append(f"book: '{line['line']}' isn't on p. {line['page']}")
        note = f"Estimate: the total in the budget book's \"{column}\" column, because no sentence gives this program's positions."
        note += " No positions." if not line["value"] else " " + capital_note(year, k, known)
        rows.append(dict(program=line["label"], kind="book only", total=line["value"], op=None, cap=None,
                         split="not stated", total_source="stated", book=line["label"], book_value=line["value"],
                         gap=0.0, notes=[note], item="", quote=line["line"], page=line["page"],
                         file=str(path.relative_to(ROOT))))
    # The budget notes' rows come last. The "book only" or "total" row that one of them covers points to it.
    first = len(rows) + 1
    for i, n in enumerate(notes_):
        at, k = first + i, key(n["program"])
        lines_ = [l for l in lines if key(l["label"]) == k or key(l["label"]).startswith(k + " ")]
        labels = [l["label"] for l in lines_]
        covered = [r for r in rows if r["kind"] in ("total", "book only") and r.get("book") in labels]
        if not covered:
            problems.append(f"{n['program']}: no total or book only row for the budget note's figure")
            continue
        n["book"] = " + ".join(r["book"] for r in covered)
        n["book_value"] = sum(r["book_value"] for r in covered)
        if n["total"] is not None:
            n["gap"] = n["total"] - n["book_value"]
            if abs(n["gap"]) > 0.05:
                problems.append(f"{n['program']}: the budget note's total {n['total']} isn't the book's {n['book_value']}")
        for r in covered:
            if r["kind"] == "total":
                if len(covered) > 1 or n["total"] is None or r["split"] == "not stated" or abs(r["gap"]) <= 0.05:
                    problems.append(f"{n['program']}: a budget note's row for a total that states its split needs a change to explain")
                    continue
                what = (f"all {n['op']:,g} are operating positions" if n["op"] == n["total"] else
                        f"{n['cap']:,g} capital positions and {n['op']:,g} operating positions")
                r["notes"].append(f"The program's approved budget note (row {at}) gives the split of the budget book's total: {what}.")
            elif len(covered) > 1:
                r["notes"].append(f"Row {at}, from a budget note, gives {n['op']:,g} operating positions "
                                  "for the TTC's lines together.")
            elif n["op"] == n["total"]:
                r["notes"][0] = (r["notes"][0].split(" May include")[0] + f" The program's budget note (row {at}) says all "
                                 f"{n['op']:,g} are operating positions: no capital positions.")
            else:
                r["notes"][0] = (r["notes"][0].split(" May include")[0] + f" The program's budget note (row {at}) splits it: "
                                 f"{n['cap']:,g} capital positions and {n['op']:,g} operating positions.")
    rows += notes_
    for row in rows:
        if row["split"] == "not stated" and "capital positions" not in " ".join(row["notes"]) and row["total"]:
            problems.append(f"{row['program']}: no note about capital positions")
        if row["split"] == "all operating" and row["op"] != row["total"]:
            problems.append(f"{row['program']}: all operating, but {row['op']} of {row['total']}")
    counted = sum(r["book_value"] for r in rows if r["kind"] in ("total", "book only") and "book_value" in r)
    if abs(counted - sum(l["value"] for l in lines)) > 0.01:
        problems.append(f"book lines used add to {counted}, not {sum(l['value'] for l in lines)}")
    if problems:
        sys.exit("\n".join(problems[:40]) + f"\n{len(problems)} problems. Nothing was written.")

    out = OUT / f"{year}.staff-positions.csv"
    with out.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, FIELDS, lineterminator="\n")
        writer.writeheader()
        for n, r in enumerate(rows, 1):
            only = r["kind"] == "book only"
            writer.writerow(dict(
                year=year, row=n, program=r["program"], kind=r["kind"], total_positions=show(r["total"]),
                operating_positions=show(r["op"]), capital_positions=show(r["cap"]), split=r["split"],
                total_source=r["total_source"],
                basis=r.get("basis") or ("book estimate" if only else "recommended" if year == 2023 else "approved"),
                book_program=r.get("book", ""), book_positions=show(r.get("book_value")), difference=show(r.get("gap")),
                note=" ".join(r["notes"]), item=r["item"], quote=r["quote"].strip(), source_file=r["file"], pdf_page=r["page"]))
    report(year, rows, skipped, gaps, lines, out)


def check_quotes_2023_and_hints(year, problems):
    """The words quoted in notes are in the agenda item, on the page given."""
    quoted = [(p, t) for _, p, t in DECIDED_2023.values()] if year == 2023 else []
    quoted += [pair for (y, _), pair in HINTS.items() if y == year]
    if not quoted:
        return
    agenda = Source(next((DATA / "budget agendas").glob(f"{year}.Budget.*")))
    for page, text in quoted:
        if not agenda.on_page(text, page):
            problems.append(f"{agenda.path.name} p. {page}: '{text}' not found")


def check_cited(year, problems):
    """The evidence that notes cite is on the page given."""
    for _, pattern, page, text in (c for c in CITED if c[0] == year):
        paths = list(DATA.glob(pattern))
        if len(paths) != 1:
            problems.append(f"Expected one file for {pattern}, found {len(paths)}")
            continue
        if tight(text) not in tight(pdfium.PdfDocument(paths[0])[page - 1].get_textpage().get_text_range()):
            problems.append(f"{paths[0].name} p. {page}: '{text[:60]}' not found")


def report(year, rows, skipped, gaps, lines, out):
    main_ = [r for r in rows if r["kind"] in ("total", "book only")]
    print(f"{out.relative_to(ROOT)}: {len(rows)} rows, {dict(Counter(r['kind'] for r in rows))}")
    split = [r for r in main_ if r["split"] != "not stated"]
    rest = [r for r in main_ if r["split"] == "not stated" and r["kind"] == "total"]
    only = [r for r in main_ if r["kind"] == "book only"]
    print(f"  operating {sum(r['op'] or 0 for r in split):,.1f} | capital {sum(r['cap'] or 0 for r in split):,.1f} | "
          f"not stated {sum(r['total'] for r in rest):,.1f} ({len(rest)} programs) | "
          f"book estimates {sum(r['total'] for r in only):,.1f} ({len(only)}: {', '.join(r['program'] for r in only)})")
    # For 2023 the changes come from Council's decision. Staff's notes were written before it.
    on_top = sum(n for n, _, _ in DECIDED_2023.values()) if year == 2023 else sum(r["total"] for r in rows if r.get("on_top"))
    print(f"  all {sum(r['total'] for r in main_):,.1f} | changes on top {on_top:+,.1f} | "
          f"book {sum(l['value'] for l in lines):,.1f}")
    for r in rows:
        if any(n.startswith("FLAG") for n in r["notes"]):
            print(f"  FLAGGED p. {r['page']} {r['program']}: {r['op']} + {r['cap']} is not {r['total']}")
    for name, total, book, why in gaps:
        print(f"  DIFFERS {name}: {total:,g} against {'nothing' if book is None else format(book, ',g')} in the book, {why}")
    for (why, name), count in Counter((s[3], s[0][:40]) for s in skipped).items():
        print(f"  LEFT OUT {count} in {name}: {why} (pp. {', '.join(sorted({str(s[1]) for s in skipped if s[3] == why and s[0][:40] == name}, key=int))})")


if __name__ == "__main__":
    if len(sys.argv) != 2 or not sys.argv[1].isdigit() or int(sys.argv[1]) not in BOOK:
        sys.exit("Usage: export_staff_positions.py YEAR")
    main(int(sys.argv[1]))
