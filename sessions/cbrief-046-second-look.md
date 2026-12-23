---
title: Changes from Henrik's second look at the dashboard, before the deploy
status: done 2026-12-23, except its look in a browser, which goes with cbrief-044's part 2
written: 2026-12-23
written_at: 66493f8
depends_on: cbrief-045
---

# cbrief-046: Changes from Henrik's second look

## Brief

**Goal:** what Henrik finds in the second look, on 2026-12-23, is fixed before the build and the review.

**Approval:** Henrik's own requests, quoted with each item.

### 1. The version at the top (done by the planner)

Henrik, 2026-12-23: "I'd like to see the version of the dashboard at the top." Then: "add the date to the version".

The header shows "Version 1 (beta)" after the Dashboard tab, with the build date on a second line, so that it fits a narrow window. Both come from the same source as the foot of the page and About (`src/version.ts`). The planner made this small change directly, so that Henrik could see it during the look.

**Checks:** at about 950 and 1400 pixels wide, the header stays one row and nothing overlaps, also when "Couldn't copy" shows the address box.

**Out of scope:** any change to `output/`, `mappings/` or `data/`; deploying.

**Before a build, a preview server or a browser,** tell the planner session. Never use ports 8080 or 5182.

**Done when:** each item's checks are in the Report and the changes are committed.

## Report

Henrik ended the second look on 2026-12-23 ("that's all") with no more findings, so item 1 is the whole brief.

- **Model and usage:** Claude Opus 5.6 (Claude Code), in the planner session. No `/usage` reading.
- **Built:** the version and the build date in the header (commits e9e7bad and d3c631e): `src/App.tsx`, `src/version.ts` and `src/index.css`.
- **Check results:** the type check passes. The header hasn't been looked at in a browser: the session that does cbrief-044's part 2 does that, and adds the result here.
- **What the brief got wrong:** nothing.
- **Left out, and why:** nothing.
- **Decisions still needed from Henrik:** none.
- **What the skill should learn:** nothing.

## Review

_(added by a fresh session)_
