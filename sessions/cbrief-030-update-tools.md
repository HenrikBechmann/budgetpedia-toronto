---
title: The page checker skips secure.toronto.ca
status: done
written: 2026-12-20
written_at: 01a82dc
depends_on: pbrief-009 (approved by Henrik 2026-12-20)
---

# cbrief-030: The page checker skips secure.toronto.ca

## Brief

**Goal:** `ai-scripts/check_page.py --web` no longer requests any address on secure.toronto.ca. It lists those links as "not checked (secure.toronto.ca is left alone)", so the pages for all eight years can be checked with `--web` in cbrief-033 and its review.

This is brief T in [pbrief-009](pbrief-009-plan-update-all-years.md), Part 3. It runs **at the same time as [cbrief-031](cbrief-031-update-mappings-output.md)**, so it must touch only the files listed under Output.

**Inputs**
- `ai-scripts/check_page.py`, and its brief and Review in [cbrief-023](cbrief-023-page-check-tool.md)
- The pages `docs/{2019..2026}-budget-restated.md`, for testing only

**Approval:** Henrik, 2026-12-20 (pbrief-009, Approval, question 7). The project rule: leave secure.toronto.ca alone.

**Output:** `ai-scripts/check_page.py` only, plus this brief's Report. The PDF page renderer is not needed for this update, so it isn't part of this brief.

**Checks**
- With `--web`, run on all eight pages. The output lists each secure.toronto.ca link as not checked. No request goes to that host: show this from the code path (the host test comes before any request), not from a network log.
- Matching is by host name, so it covers `secure.toronto.ca` with any path or query, and nothing else. A link to `www.toronto.ca` is still checked.
- Without `--web`, the counts of passed, failed and not checked are the same as before the change for every page. Give the counts before and after.

**Out of scope:** any other change to the checker, the pages, `docs/`, `scripts/`, `mappings/`, `output/`, the skill and `sessions/agenda.md`. Send anything else you find to the planner.

**Done when:** the checks above are in the Report with their numbers, and the change is committed and pushed by the session (standing OK), naming only `ai-scripts/check_page.py` and this brief. Tell the planner when you finish (sessions/README.md, "Working alongside other sessions").

## Report

- **Model and usage:** Claude Opus 5.5 (claude-opus-5-5), 2026-12-20. A small session, so no `/usage` reading was taken.
- **Built:** in `ai-scripts/check_page.py`, a constant `LEFT_ALONE = "secure.toronto.ca"` and a test `Page.left_alone(address)`, which compares the address's host name (from `urllib.parse.urlsplit`, so case and port don't matter) with that name and nothing else. In `check_links`, when `--web` is given, each address on that host is recorded as `not checked` with the reason `secure.toronto.ca is left alone`, and is removed from the list **before** the list goes to `request`, the only function that calls curl. So no request can reach the host. The usage line at the top of the file says so. Without `--web` nothing changes: those addresses stay "not requested", as before.
- **Check results:**
  - *Host test*, on eight addresses: true for `https://secure.toronto.ca/council/agenda-item.do?item=2024.EX12.1`, `https://SECURE.toronto.ca` and `http://secure.toronto.ca:443/x`; false for `https://www.toronto.ca/legdocs/x.pdf`, `https://toronto.ca/`, `https://notsecure.toronto.ca/`, `https://secure.toronto.ca.evil.com/` and `https://www.toronto.ca/?q=secure.toronto.ca`.
  - *Without `--web`*, before and after the change (the earlier version was run from a copy just before the edit, on the same files). The whole printed output was identical for every page, not just the counts:

    | Page | Passed | Failed | Not checked |
    |---|---:|---:|---:|
    | 2019 | 460 | 0 | 406 |
    | 2020 | 413 | 0 | 402 |
    | 2021 | 535 | 0 | 472 |
    | 2022 | 529 | 0 | 428 |
    | 2023 | 528 | 1 | 445 |
    | 2024 | 502 | 0 | 459 |
    | 2025 | 387 | 0 | 362 |
    | 2026 | 336 | 0 | 339 |

    The one failure on the 2023 page was there before the change and isn't a link. It's out of scope here.
  - *With `--web`*, on all eight pages. Besides the code path above, `Page.request` was wrapped for this run to record every address it was given: none was on secure.toronto.ca. Every other web address passed.

    | Page | Web addresses | Requested | Passed | Left alone (lines) | Requests to secure.toronto.ca | Requests to www.toronto.ca |
    |---|---:|---:|---:|---|---:|---:|
    | 2019 | 29 | 25 | 25 | 4 (all on line 579) | 0 | 21 |
    | 2020 | 15 | 14 | 14 | 1 (585) | 0 | 11 |
    | 2021 | 19 | 18 | 18 | 1 (701) | 0 | 15 |
    | 2022 | 17 | 16 | 16 | 1 (623) | 0 | 14 |
    | 2023 | 35 | 34 | 34 | 1 (664) | 0 | 32 |
    | 2024 | 33 | 31 | 31 | 2 (658, 659) | 0 | 29 |
    | 2025 | 24 | 23 | 23 | 1 (546) | 0 | 21 |
    | 2026 | 30 | 29 | 29 | 1 (506) | 0 | 25 |

    All twelve left-alone links are council agenda items (`/council/agenda-item.do?item=…`). The report lists each one under NOT CHECKED, for example `line 658: web address: https://secure.toronto.ca/council/agenda-item.do?item=2024.MPB15.1  [secure.toronto.ca is left alone]`. Line numbers are those of the pages at commit 024bb47; cbrief-033 will change the pages.
- **What the brief got wrong:** nothing that changed the result. The brief says the commit names only the checker and this brief. Running a brief also means updating its row in the queue (sessions/README.md, "What Henrik says"), so this session also committed that one row. cbrief-031's own change to its row in the same file was left out of this commit.
- **Left out, and why:** nothing in scope. The links to secure.toronto.ca are still not checked by any means. No session should open them. Only Henrik can check them, in a browser, if he wants them checked.
- **Decisions still needed from Henrik:** none.
- **What the skill should learn:** nothing for `prepare-budget-year`. It's a rule for tools: a host the project leaves alone is tested by host name before any request is made, and every link it skips is listed as not checked, never as passed.

## Review

_(Reviewed with cbrief-031 to cbrief-033: see the review plan in [cbrief-033](cbrief-033-update-pages.md).)_
