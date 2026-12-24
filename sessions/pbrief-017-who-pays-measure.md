---
title: A combined measure for the dashboard, showing who pays for each program
status: queued
written: 2026-12-24
depends_on: none (Henrik's answer on the layout can come from the mock-ups)
---

# pbrief-017: A combined measure, showing who pays for each program

## Brief

**Goal:** an approved design for a measure that shows a program's revenues, costs and transfers together, balanced by the taxes and general revenue that pay for the rest. Every amount is positive. A coding brief can then be written from it.

**Why:** Henrik, 2026-12-24: revenues as negative numbers under net cost are "a little hard to read". Henrik asked for a design discussion on one stacked bar: "showing revenue, less expense, balanced by implied tax support", perhaps with internal transfers.

**Already settled:** the remainder is called **"Taxes and general revenue"** (Henrik, 2026-12-24: "that's more accurate"). It comes from a pool that also holds the land transfer tax and other corporate revenue, so "tax support" would be slightly wrong.

**Inputs:** `output/{year}.normalized-budget.csv` (`adj_type`, `group`, `amount`), `data/summaries/2026.net.csv`, and the measures in `web/dashboard/src/model.ts` (`MEASURE_NAMES`, `CHARGES_NAME`), `Panel.tsx`, `Chart.tsx`, `Metrics.tsx` and `Trend.tsx`. Read the `dataviz` skill before drawing the mock-ups.

### What the planner checked (2026, whole programs)

- **Transfers have to be included.** With internal transfers and internal charges counted, the remainder equals the net budget in the City's budget book (PDF pp. 262 to 263) for 52 of the 55 programs whose names match, to within $50,000. The other three are Toronto Water, Solid Waste Management Services and the Toronto Parking Authority, where J01 to J03 add the money that the City's file leaves out. Check the names that didn't match: Capital & Corporate Financing, City Manager Services and the three Non-Program ones.
- **Without transfers the picture is wrong.** Shelter and Support Services' net cost is $504.9M on the dashboard. $327.7M of its money comes from reserves, and its remainder is $235.2M.
- **Below program level,** transfers are mostly spread over several services. In 2026, 31 programs have transfers and more than one service, and in 6 of them ($224M of $5,564M, by size) every transfer is on a single service. That doesn't show that the others match the service they pay for.
- **By program, in $ millions.** The two sides are equal, apart from rounding:

  | Program | Own revenue | Provincial and federal | From reserves | Charged to other City programs | Taxes and general revenue | Outside costs | Charges from other City programs | To reserves and capital |
  |---|---|---|---|---|---|---|---|---|
  | Children's Services | 4.3 | 1,470.3 | 1.4 | 5.1 | 101.6 | 1,578.2 | 1.8 | 2.7 |
  | TTC, conventional | 1,177.1 | 279.5 | 77.5 | 2.5 | 1,289.2 | 2,807.7 | 0.0 | 18.1 |
  | Police Service | 114.5 | 37.8 | 47.9 | 65.9 | 1,432.9 | 1,685.2 | 0.1 | 13.7 |
  | Shelter and Support | 0.3 | 221.5 | 327.7 | 0.0 | 235.2 | 718.5 | 8.3 | 58.0 |
  | Toronto Water | 1,643.2 | 0.0 | 0.0 | 0.4 | 0.0 | 443.8 | 76.2 | 1,123.6 |

### Proposed design, to be tested in the mock-ups

1. **In a list of programs or groups:** one stacked bar each, showing who pays. Its length is all the money that the program uses.
2. **For one program, or the whole City:** two bars of equal length, "Where the money comes from" and "Where it goes".
3. **For the whole City,** the remainder is zero, so taxes show as a source of their own.
4. **By inputs:** greyed out, with the reason. One type of expense has no funding of its own.
5. **"Net cost" stays** for now. Dropping it is a later decision, and links use it.
6. **Whole programs and their groups first.** Services and activities only if question 4 below allows it.

### Work

1. **Mock-ups with real 2026 figures,** as one page that Henrik can open: the list, a single program, the whole City, a program that needs no support (Toronto Water), one that pays in (Toronto Building, $15.4M), the corporate accounts, a group of programs, and a phone width of 360 pixels. Draw each at the dashboard's real sizes. Include the table that goes with each chart, because the dashboard always offers both.
2. **All eight years.** Work out the remainder for every program and year. List where it can't be compared between years, starting from `mappings/trend-notes.csv`.
3. **Edge cases,** each with a proposal: negative amounts inside a source (offsets, and refunds in revenue, such as the $98.9M in Non-Program Expenditures); charges between two programs of the same group, which cancel in the group; sources too small to see or label.
4. **How it fits the rest:** Compare, Trend, per 100,000 population, 2026 dollars, the Programs filter, "See the rows", the downloads, "Cite", and the link's address.

**Questions for Henrik,** each to be answered from the mock-ups:

1. **Does the layout match what Henrik had in mind:** who pays in the list, and two bars for a single program? *Recommended.*
2. **What is the measure called?** *Recommended:* "Who pays for it". The bars need headings too: "Where the money comes from" and "Where it goes".
3. **What are the sources?** *Recommended:* own revenue, provincial and federal support, reserves, charged to other City programs, and taxes and general revenue. Own revenue could be split into fees and other.
4. **How deep does it go?** *Recommended:* whole programs first. Look at the largest programs' services, and say whether the transfers sit where they're used.
5. **Bars by dollars or by percent?** *Recommended:* dollars first, with percent as a choice. Dollars show size, and percent shows who pays in a small program.
6. **What about a program that pays in?** *Recommended:* show it on the "Where it goes" bar, as "To general revenue".

**Deliverable:** the mock-ups, the eight-year check, and the design with its wording, in this brief's Report. A throwaway page is fine for the mock-ups. Say where it is.

**Out of scope:** dashboard code; any change to `output/` or `mappings/`; and flow (Sankey) charts, which Henrik ruled out on 2026-12-21, because money isn't earmarked. For the same reason, the wording must not say that a given tax dollar pays for a given program.

**Workboxes** has priority on this machine. Ask its planner before opening a browser to check the mock-ups.

**Done when:** Henrik has answered the six questions, and the approval is recorded below.

## Approval

_(Henrik's decision on each proposal, with the date)_

## Report

_(added by the session that runs it)_

## Review

_(only if Henrik asks for one)_
