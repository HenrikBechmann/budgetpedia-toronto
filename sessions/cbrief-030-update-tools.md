---
title: The page checker skips secure.toronto.ca
status: queued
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

- **Model and usage:**
- **Built:**
- **Check results:**
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(Reviewed with cbrief-031 to cbrief-033: see the review plan in [cbrief-033](cbrief-033-update-pages.md).)_
