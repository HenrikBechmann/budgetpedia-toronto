---
title: Small follow-ups to the pages, the page checker and the skill
status: done
written: 2026-12-27
written_at: 8008145
depends_on: none
---

# cbrief-067: Small follow-ups to the pages, the page checker and the skill

## Brief

**Goal:** close what is left from the joint review of December 20 ([cbrief-033](cbrief-033-update-pages.md), follow-ups 3 and 5). The two dashboard items from the agenda are in cbrief-065.

**Approval:** Henrik, 2026-12-27, for the brief. The wording in part 3 is approved too (Henrik, 2026-12-27: "wording approved").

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

Run in the planner session on 2026-12-27.

**1. `check_page.py`:** it follows redirects itself, up to 10, and tests each address before requesting it. A link that leads to secure.toronto.ca is listed as not checked, with the reason. Only plain http and https addresses are requested. A final dot on the host name is removed before comparing. Tested with a server on this computer only: a plain page, one and nine redirects, a loop, a redirect to secure.toronto.ca directly, through a second address, and with capitals and a final dot. The test stops if curl is given any address off this computer, and it never was.

**2. The skill:** the rule is in the part about checking a page after a figure changes.

**3. The wording:**

- "Mostly developers" is gone from the text of all eight pages (10 places) and from rules C19 and R20 in `product_notes.py`. The eight books were searched again: 2019 to 2025 say "property owners" for Section 37 money, and 2026 says "Property Developers".
- "Income or spending" is now "revenue or expenses" on all eight pages.
- 2019: the published spreadsheet does have $12,093.6M. It isn't typed: `product_notes.py` works it out from the rounded $45.4M. It now starts from $45.404M (agenda item 2019.EX2.5, PDF p. 5), which gives $12,093.5M, as on the page. The surplus of $1,646.5M is the same either way.
- 2026: the link still went to the weak points. It now goes to the note.
- Each page has a new list, "Changes since revision 4" for 2026 and "Changes since revision 3" for the others. The next revision of each spreadsheet has its line too.
- The lists of earlier changes keep the old words, because they say what those versions said.

**Checks:** `check_page.py` for all eight years, before and after: no failure in any, and no figure changed. The new items it couldn't check are all in the new lists of changes: the quoted words, and four figures for 2019. Those were checked by hand. A search finds the old phrases only in lists of changes. The notes for each year's next spreadsheet load without a stop, but no spreadsheet was built.

## Review

A fresh session (Claude Opus) read every changed line on 2026-12-27. It confirmed the changed wording, the 2019 correction, the books' words with their pages, the 2026 link and the lists for the next revisions. It had nine findings within the brief. All were fixed the same day by the session that made the changes, and checked by it, not by the reviewer.

1. **The new lists named the wrong section.** "Income or spending" is under "Why bother?", not in the weak points. The brief's table has the same mistake.
2. **Oddly spelled addresses could still reach secure.toronto.ca:** one or three slashes, an encoded letter or dot, or braces. No link on the pages is spelled that way. Now only plain host names on http or https are requested, and anything else is listed as failed, with the reason.
3. **Curl's own settings file could turn redirects back on.** `-q` now leaves it out.
4. **Redirects to addresses with brackets failed,** which was new. `-g` fixes it. A chain of more than 10 redirects now fails too, as the brief asked.
5. **The Statement sheet's note about the last review** would have been wrong in the next revision. It now names the review of 2026-12-21, and says that notes are reworded (2019: and one amount in a note corrected).
6. **The 2026 list** said that every change was in all eight years, but the corrected link is only there.
7. **"The budget books say 'property owners'"** was too broad, because the 2019 book also has "contributions from developers" on another page (PDF p. 318). It now says where the books describe this money.
8. **"Who has checked it"** now mentions this review on every page.
9. **2019's note for the next revision** now says "Revision 3" instead of "The last revision".

After the fixes, the local tests cover each of these spellings and the settings file, and pass. `check_page.py` was run again for all eight years: no failure.

**Added after the review:** the reason for rule C19 in all eight `mappings/{year}.classification.csv` said "Developers pay this money to the City". It now says "Property owners pay this money to the City" (approved by Henrik, 2026-12-27). `normalize_year.py` was run for all eight years, and nothing in `output/` changed.

Two related phrases were changed the same way (approved by Henrik, 2026-12-27). In the C19 reasons for 2023 and 2024, "may not be developers' money" is now "may not be Planning Act money". In the reason for rule R20, in all eight `{year}.groups.csv`, "Developers' money" is now "Property owners' money". All eight years were run again, and nothing in `output/` changed.

**Not checked:** a spreadsheet built from the new notes, and a live request to any City address.
