# Normalizing the City budget: Henrik's method, first pass

From Henrik, 2026-12-18, in a Claude Code session. Henrik's own words.

The overall first goal is to create a normalized budget (common recognition) from the City budgets which are heavily distorted (I'll explain).

Fist pass (you can start with 2026 or both 2026 and 2025 if that helps):

1. You'll notice that the amount columns at the right don't balance to 0 (they should). Be careful to exclude the year figure as the column heading, it's typically numeric. In the past I've noticed that the imbalance is the aggregate of the Water, Waste, and Parking program surpluses. So the first task is to add the correcting entries, making sure they are 'posted' correctly (presumably analagous to the posting of the deficits of the other programs)

2. Debt interest and principal have historically been combined into 'debt servicing'), but interest is expense, and principal from the operating budget point of view is an internal cash transfer (more about that later), so the one line needs to be separated into two. I'm thinking that treating the spreadsheet as a journal would be a sensible approach, iow backing out the existing debt service line and adding the two interest and principal lines. Finding a credible way of estimating the split is an issue (a lookup somewhere?). I've been using 50% each shich seems to be reasonable good.

3. The spreadsheet conflates internal cash transfers (to and from reserves, to capital investments, and the aforementioned principal) with external revenues and expenses. So the revenue/expense allocation column needs to be revised to revenue, expense, internal transfer classifications. I think existing columns should be left in place, and adjusate columns should be added.

4. The spreadsheet treats recoveries as revenues and discounts as expenses, whereas they should be offsets (per the accounting rule of treating forseeable recoveries and discounts as offsets). See for example inter-divisional charges and recoveries, which, the way they're currently handled, causes double counting.

5. Ideally parking tag enforcement should be extricated from capital accounts (~300M), and set up as a separate program, possibly by examining the individual parking tags budget, but I'm not convinced we can do that deterministically. That would be for later I think.

I think steps 1-4 to start (possibly using the 50% split for debt service as a stand-in) would be a good start.

That would serve as a starting point for creating something that looks like a familar 'income' statement

---

## Decisions from the discussion, 2026-12-18

Summarized by Claude. Not Henrik's own words, except where quoted.

- **Format:** revenues less expenses, less net internal transfers, equals zero. The transfers are the allocation of the operating surplus. Line items keep the City's signs.
- **Capital recoveries:** the 2026 treatment (negative expenses) is right: "The city seems to have fixed something!" Other years should show them as an offset to expenses, not as revenue.
- **Water, Waste and Parking surpluses:** "the surpluses aren't revenue in any case, they're savings".
- **Debt split:** 58% principal and 42% interest for 2026, from the 2025 annual financial report, labelled as an estimate.
- **Reserves for insurance, vehicles and sick leave:** internal transfers, like debt principal, but flagged.
- **Other offsets:** "Other Recoveries" gets a line-by-line look. The waste rebate offsets waste fees.
- **Parking tags:** later. Henrik's pointer is item 67 in `2026.Budget.Agenda Item History - 2026.MPB38.1.pdf`:
  - Item 67 (PDF p. 23): Toronto Police Service Parking Enforcement Unit, $66.2M gross, $2.3M revenue, $63.9M net, 394 positions. It links to a detailed budget document on toronto.ca, which we don't have in `data/`.
  - Corporate Accounts, just before item 74 (PDF p. 25): Parking Tag Operations, $76.594M gross, $155.580M revenue, 394 positions. These match the budget book, PDF p. 263.
  - The same 394 positions appear in both, so the $66.2M is probably part of the $76.6M. Don't add them together. Not confirmed.
