---
title: The visits notice, and four small fixes from the reviews of cbrief-048 and cbrief-049
status: queued
written: 2026-12-23
written_at: 8840a35
depends_on: cbrief-051, so that both share one build
---

# cbrief-052: The visits notice, and four small fixes

## Brief

**Goal:** the notice "Visits to this site" says exactly what is counted, and the reviews' small faults are gone.

**Approval:** Henrik, 2026-12-23: "all approved as recommended". The question named the notice, and the next deploy as the time for it. The four fixes are the reviewer's suggestions. They change no approved wording, except that item 4 shortens a note: show Henrik the new wording in the Report before the deploy.

**Run it after cbrief-051, in the same session if possible.** They need one build and one deploy.

### What to change

1. **The notice,** in `web/public/index.html` and `web/dashboard/src/about.md`, the same in both:

   > We count visits with [GoatCounter](https://www.goatcounter.com/help/privacy), to see how many visits the site gets and how people find it. It uses no cookies. It stores totals by page, referring site, country, browser and operating system, not a record of each visitor. So that a visit is counted once for each page, it keeps your IP address and your browser's full identification in memory for up to 8 hours, and stores neither. What you select in the dashboard isn't sent to GoatCounter.

2. **`web/public/visits.js`:** put the calls to `toggle()` and `count()` in a `try`, so that an error there can't stop the dashboard from opening.
3. **`web/dashboard/vite.config.ts`:** stop the build, with a clear message, when the front page's "Last updated" line isn't found. A line with no number, or for another day, is still fine.
4. **The staffing trend for the whole City** (`Trend.tsx`, `staffing.ts`): in the note "Left out of both the positions and the dollars", give each program one entry with its years, instead of one for each year. If the reasons differ between years, keep each reason with its years.
5. **`web/dashboard/package-lock.json`:** set its version to match `package.json`, with `npm install --package-lock-only`. Nothing else in the file should change.

**Checks:**
- The notice is word for word the same in both places and in the built files.
- With a `fetch` that throws at once, the dashboard still opens. A normal visit still sends one request, with nothing that the reader selected.
- The build stops when the line is missing, and works for the line with and without a number.
- Item 4 loses no program, year or reason: compare the note before and after.
- The dashboard's type check and build pass.

**Slot:** ask the Workboxes planner before the build and any browser run. Block goatcounter.com in any browser that opens the live site.

**Out of scope:** new features, and any change to `output/` beyond cbrief-051's.

**Done when:** the checks pass and the dashboard is built. Deploy only when Henrik says so, after changing the front page's "Last updated" line and committing it.

## Report

_(added by the session that runs it)_

## Review

_(added by a fresh session)_
