---
title: Small follow-ups to the pages, the page checker and the skill
status: queued (part 3 waits for Henrik's approval of the wording)
written: 2026-12-27
written_at: 8008145
depends_on: none
---

# cbrief-067: Small follow-ups to the pages, the page checker and the skill

## Brief

**Goal:** close what is left from the joint review of December 20 ([cbrief-033](cbrief-033-update-pages.md), follow-ups 3 and 5). The two dashboard items from the agenda are in cbrief-065.

**Approval:** Henrik, 2026-12-27, for the brief. The wording in part 3 is proposed, and waits for approval.

### 1. `ai-scripts/check_page.py`: never request secure.toronto.ca

- `curl -sL` follows a redirect without testing the new address. Follow redirects one at a time, and test each address with `left_alone` before requesting it. Stop after a fixed number.
- `left_alone` doesn't recognize the host name with a dot at the end. Remove a final dot before comparing.
- Test both with a local server or a stand-in for curl. Never test with a real request to secure.toronto.ca.

### 2. The `prepare-budget-year` skill

Add this rule where the skill updates the page: after a total moves, list every figure on the page that is about the size of a total, and account for each one. Searching only for the old totals misses the what-ifs, because they are the old total plus or minus something.

### 3. Four wording points on the pages

Each may have changed since December 20, so check it first.

| Where | Now | Proposed |
|---|---|---|
| All eight pages, and `scripts/product_notes.py` | Planning Act money is paid by "property owners, mostly developers", in places "as the budget book says". The books say "property owners" (2019 to 2025) and "Property Developers" (2026). "Mostly" is ours | "property owners", without "mostly developers". Keep the 2026 book's words where a page quotes them |
| All eight pages, weak points | "It treats some money given back as income or spending." | "It treats some money given back as revenue or expenses." These are budgets, not spending |
| 2019 | $12,093.5 million on the page (line 150), and $12,093.6 million in the spreadsheet's draft, which started from a rounded figure | Keep the page. If `product_notes.py` still has the other figure, correct it for the next revision |
| 2026, "Who has checked it" | It linked the grant at Exhibition Place to the weak points, but that note is in change 7 | Link change 7, if it still points to the wrong place |

Published spreadsheets don't change. Wording in `product_notes.py` goes out with each year's next revision.

**Checks**

- `check_page.py` for all eight years, before and after: no new failure, and no figure changed.
- A search for each old phrase finds nothing, or only text that quotes the City or describes an earlier version.
- Each page's list of changes says what changed.

**Out of scope:** any figure in `output/`, a new spreadsheet revision, and the dashboard.

**Done when:** the checks pass, and a fresh session has read the changed lines.

## Report

## Review
