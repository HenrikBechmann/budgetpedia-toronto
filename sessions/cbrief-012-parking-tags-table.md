---
title: Add a "Parking tags as a whole" table to the 2026 and 2025 pages
status: done
written: 2026-12-19
written_at: eda9622
depends_on: none
---

# cbrief-012: Add a "Parking tags as a whole" table to the 2026 and 2025 pages

## Brief

**Goal:** a reader of the 2026 or 2025 page can see what parking tags cost and bring in, in one small table. Today the money is spread over several corporate rows and other programs, and nothing on the pages puts it together. The table stands beside the statement. It doesn't change it.

**Inputs:** all amounts below are in thousands of dollars.

| Source | 2026 | 2025 |
|---|---|---|
| Council's decision, in `data/budget agendas/` | 2026.MPB38.1, PDF pp. 23 (item 67, the unit) and 25 (Parking Tag Operations) | 2025.MPB27.1, PDF pp. 16 (item 59, the unit) and 18 (Parking Tag Operations) |
| Budget book, in `data/budget books/` | PDF pp. 263, 265 and 267 | PDF pp. 103, 105 and 107 |
| Parking Enforcement Unit's budget notes | `data/budget notes/2026.Toronto Police Service Parking Enforcement Unit.backgroundfile-261633.pdf`, PDF pp. 3, 12 and 15 | [backgroundfile-251987](https://www.toronto.ca/legdocs/mmis/2025/bu/bgrd/backgroundfile-251987.pdf), PDF p. 5. Not saved |
| The City's briefing note on all parking tag costs | Not found. The [staff budget report](https://www.toronto.ca/legdocs/mmis/2026/bu/bgrd/backgroundfile-261659.pdf) says there is one (PDF p. 3) | [Briefing Note 9](https://www.toronto.ca/legdocs/mmis/2025/bu/bgrd/backgroundfile-252539.pdf), January 10, 2025. Not saved. Its tables are images, so read pages 2 and 3 as pictures |
| Detailed budget, in `working/` | Rows 6023, 6029, 6039, 6073 and 3970–3986 | Rows 7008, 7015, 7027, 7073 and 4315–4367 |

If the two 2025 files still aren't in `data/budget notes/` when this runs, check the figures against temporary copies and link to the City's addresses. Saving them needs Henrik's OK.

**The figures to show**

| | 2026 | 2025 |
|---|---:|---:|
| Parking Enforcement Unit, gross | 66,199.3 | about 59,677 |
| Payments to the Province | 10,395.0 | 10,682.5 |
| **Costs, as Council approved them** | **76,594** | **70,359** |
| **Revenue** | **155,580** | **144,994** |
| **Net revenue** | **78,986** | **74,635** |
| Support from other City programs | not found | 14,378.5 |

- **2025 unit:** 57,509.8, plus a further $2.167 million that Council approved for the 2024 collective agreement. Adding row 7027 gives the book's 70,359.
- **2025 costs, use 70,359.** The 2026 budget documents give 72,207 for 2025, which is a later restatement. If the page mentions it, say so.
- **2025 revenue:** Briefing Note 9 splits the 144,994.3 into 142,849.0 from tags and 2,145.3 earned by the unit. So the book's line includes the unit's own revenue. For 2026 the same split would be 153,290 and 2,289.9, but no document that we found says so. Mark it as an inference, or leave it out.
- **2025 support costs:** Revenue Services 5,956.6, Court Services 1,844.5 and Legal Services 6,577.4. They are in those programs' budgets, not in the 70,359. The note says that the Legal Services figure also covers red light camera and speed camera disputes, so it overstates the cost of parking tags. After support, the 2025 net is about 60,256.
- **The note's own net figure is 62,423.5.** It is about 2,167 higher than ours because the note came before the collective agreement money was added.

**What the page has to say beside the table**

1. **The figures are the City's, on the City's terms.** The unit's 2026 costs include 3,366.4 for its capital contribution and 1,072.1 for other reserves, and its revenue includes 1,369.9 drawn from reserves. Our statement counts those as transfers inside the City. So the table's lines can't be subtracted from the statement's lines.
2. **Why it is only a table.** The detailed budget doesn't list the unit as a program. Some rows match it exactly: 3,366,400 (row 6023, 2026) and 3,268,400 (row 7008, 2025) are its capital contributions. The payments to the Province are rows 6039 and 7027. The unit's salaries (55,166.5 for 2026, with benefits) have no row of their own. The corporate salary row is −13,783.8 in 2026 (row 6029) and 150,060.9 in 2025 (row 7015), so the unit may be inside it, but nothing in the files shows that. Say what the files show, and label the rest as an inference.
3. **The fines row isn't the same figure.** The corporate `Fines` row is 157,940.0 in 2026 (row 6073) and 219,507.6 in 2025 (row 7073). Neither equals the parking revenue. Don't guess why.
4. **Parking ticket processing is already in another program.** Financial Operations and Control has a service named `RS-Parking Ticket`: 2,835.7 of costs and 278.3 of revenue in 2026 (17 rows), and 3,039.1 and 259.1 in 2025 (53 rows). The 2025 figure is less than the note's 5,956.6 for Revenue Services, and we don't know why. Don't add it to the table, because that would count some costs twice.
5. **The Parking Authority's own enforcement is left out,** about $2.4 million a year by the 2025 note. The City leaves it out too.

Use plain language and millions of dollars, like the rest of each page. One short section is enough: the table, then the notes that a reader needs in order not to misuse it. The other points can go in one sentence each, or be left out if they don't help the reader.

**Approval:** Henrik approved the table for both pages, with the statement left alone, on 2026-12-19 in the planner session. No mapping is involved.

**Output:**

- `docs/2026-budget-restated.md` and `docs/2025-budget-restated.md`: a new section, "Parking tags as a whole", under "Where the money goes", with a link to it from the fines figure under "Where the money comes from". Add the documents used to Sources.
- This brief's Report, and the queue.

**Checks:**

- A script compares every figure in the new sections with the cited page or row. The briefing note's tables are images, so check those figures by eye, and say so in the Report. A figure that doesn't match fails.
- Costs and revenue add up: 66,199.3 + 10,395.0 = 76,594.3 and 155,580 − 76,594 = 78,986; 57,509.8 + 2,167 + 10,682.5 = 70,359 within 1, and 144,994 − 70,359 = 74,635.
- `output/`, `mappings/`, `working/` and `data/products/` are unchanged. The published spreadsheets still match the checksums in `data/products/revisions.csv`.
- No other figure on either page changed. Show this with `git diff`.
- The new links work, inside the pages and out.

**Out of scope:** any change to a mapping, the statement or the spreadsheets. Also the 2024 page. Briefing Note 9 has the 2024 figures as well (63,339.9 of costs and 122,705.7 of revenue, before support), so it could be added later if Henrik wants it.

**Done when:** both pages have the section, the checks pass, and the Report lists anything that differed from this brief.

## Report

Run on 2026-12-19. Both pages have the section "Parking tags as a whole", at the end of "Where the money goes", with a link from the fines figure. No mapping, statement figure or spreadsheet changed.

- **Model and usage:** Claude Opus 5.5. No `/usage` reading was taken.
- **Built:** the two sections, the two links, the added sources, and a sentence under "Not reviewed yet" on each page. Each page shows its own year only.
- **Check results:**
  - A script in the session's scratch folder ran 74 checks, and all passed. It compares the figures with the cited PDF page or row, and fails if an amount in the new sections isn't on its list of sourced amounts (13 amounts for 2026, 25 for 2025). It also checks the links inside both pages.
  - **Read by eye, not by script:** the tables in Briefing Note 9, PDF pp. 2 and 3, which are images. These are 5,956.6, 1,844.5, 6,577.4 and 14,378.5 for support; 142,849.0, 2,145.3 and 144,994.3 for revenue; and 62,423.5 for the note's net. The note's text also gives $14.379 million and $62.424 million.
  - 2026: 66,199.3 + 10,395.0 = 76,594.3, and 155,580 − 76,594 = 78,986. 2025: 57,509.8 + 2,167 + 10,682.5 = 70,359.3, and 144,994 − 70,359 = 74,635. After support, 60,256.5.
  - `output/`, `mappings/`, `working/` and `data/products/` are unchanged, and the three published spreadsheets match `revisions.csv`.
  - `git diff` shows no change to any figure that was already on either page.
  - The five toronto.ca PDF links work. The two agenda links on secure.toronto.ca return 403 to a script, so they weren't tested. Both addresses were on the pages before.
- **What the brief got wrong:** nothing that changes the table. Four details:
  - The two 2025 files are no longer "Not saved". Another session saved them in `data/budget notes/` while this ran, with Henrik's approval according to the planner. They are identical to the copies checked here, and the 2025 page cites them by name.
  - "Costs, as Council approved them" doesn't quite fit 2025. Council's decision gives the unit's amounts, and approves Parking Tag Operations "as set out in Briefing Note 9". The total of 70,359 is the budget book's. The page says which is which.
  - The unit's "own" 2,145.3 of revenue in 2025 includes 1,325.3 drawn from reserves, so the page doesn't say that the unit earned it.
  - Financial Operations and Control has a second service with parking tickets in its name, `RS-Tax, Utility & Parking Ticket Client Services`: 9,330.1 of costs in 2026 (57 rows) and 8,613.4 in 2025 (132 rows). It also covers property tax and utility accounts, and the file doesn't split them. The 2026 page mentions it without an amount.
- **Left out, and why:**
  - The 2026 split of revenue between tags and the unit, because no document gives it.
  - The Parking Authority's own enforcement, and the corporate salary row for 2026. They don't help a reader use the table.
  - The 2026 briefing note. A web search didn't find it either.
- **Decisions still needed from Henrik:**
  - Whether to save the 2026 staff report (backgroundfile-261659), which the 2026 page now cites. Recommended, because every other cited document is saved.
  - Whether to add the table to the 2024 page. Briefing Note 9 has the figures.
- **What the skill should learn:** when an activity's money is spread over several programs, a small table beside the statement can show it without changing any mapping. Use the City's own totals, say what they include that the statement treats differently, and list the rows that can and can't be matched. Check what a "revenue" figure contains, because it may include draws from reserves.

## Review

_(added by a fresh session)_

- **Totals recomputed from the original files:**
- **Dropped rows, double counting, unexplained jumps:**
- **Mappings applied as approved:**
- **Problems and follow-ups:**
