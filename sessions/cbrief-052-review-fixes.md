---
title: The visits notice, and four small fixes from the reviews of cbrief-048 and cbrief-049
status: done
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

Done 2026-12-23 (Claude Opus 5.6), in the same session as cbrief-051. The checks below are of version 1.1.1 built from commit bc13a8b.

1. **The notice** is word for word the Brief's in both files, in the built files, and as both pages show it.
2. **`visits.js`:** an error in `toggle()` or `count()` no longer reaches the page. With a `fetch` that throws at once, the last build shows a blank page and this one opens.
3. **`vite.config.ts`:** the build stops, and says why, when the "Last updated" line is missing. It works with a number, without one, and with another day's date.
4. **The staffing trend:** the note has 4 entries, one for each program, instead of 13. The downloaded table uses the same text.
5. **`package-lock.json`:** only its two version lines changed. The licences file came out the same.

**The new wording of item 4, for Henrik:**

> Left out of both the positions and the dollars, with no measure:
>
> - City Council, 2019 to 2026: The count (25) appears to cover elected officials only: the program's salaries and benefits are $19.1 million (2019), $19.2 million (2020 to 2021), $21.6 million (2022), $22.2 million (2023), $22.7 million (2024), $23.1 million (2025) and $29.7 million (2026). Our reading; the City doesn't say.
> - Mayor's Office, 2019 to 2026: The count (1) appears to cover elected officials only: the program's salaries and benefits are $2.5 million (2019 to 2022), $2.9 million (2023 to 2024), $3.0 million (2025) and $3.1 million (2026). Our reading; the City doesn't say.

Toronto and Region Conservation Authority (2019) and Housing Secretariat (2022) keep their reasons, with the year after the name.

**Checks**

- **Item 4 loses nothing:** a script rebuilt every program's reason for every year from the merged text, and all 57 equal the originals.
- **In a headless Chromium,** from the built files, with GoatCounter intercepted and nothing else allowed out: the staffing trend at 1,400 and 390 pixels, one 2020 staffing view, About, and the front page at both widths. There were no console errors. Each page sent one request, with nothing that the reader selected.
- The type check and the build pass.

**Deployed 2026-12-23,** about 13:36, after Henrik's yes in this session: "Last updated December 23, 2026 (4)", built from commit d49fb3a. The browser checks passed again on that build. On the live site, with GoatCounter blocked, both pages show the notice, the date and the number, and the staffing trend shows 52,971.0 positions for 2020 and the 4 entries.

## Review

**Result: passes, with one repeated note to tidy.** All four fixes work, and the live files are the ones reviewed. Reviewed 2026-12-23 by a fresh session (Claude Opus 5.6).

**What I checked**

- **The notice.** It is word for word the Brief's on the front page and in About, and it shows on both pages. The old wording is gone from the build.
- **`visits.js`, 14 cases in a small test harness.** When `fetch` throws or returns nothing, or the `#dont-count` step throws, no error reaches the page. The old file fails in those cases. A normal visit still sends one request, with only fixed values, and another host sends none. In a real browser with a `fetch` that throws, the dashboard opens normally.
- **The "Last updated" line.** The build stops with a clear message when the line is reworded. It works with "(4)", and with no number.
- **The merged reasons (item 4).** I rebuilt all 127 reasons in the dashboard's data, estimates included, from the merged text, and none was wrong. The whole City's staffing trend shows 4 entries, and the downloaded table has the same 4.
- **The build and the live site.** A build from a clean copy of d49fb3a gives the same 15 dashboard files, byte for byte. All 19 live files equal the local ones. In `package-lock.json`, only the version changed. The type check passes.
- **In a real browser** (headless Chromium), from the built files, with GoatCounter intercepted: the staffing trend at 1,400 and 390 pixels, several single programs, About, and the front page at both widths. Each page sent one request. There were no console errors, and no other outside site was contacted.
- **The check that the review of cbrief-049 missed.** Changing the trend to one panel, then Back, returns to the same address and sends nothing more.

**Findings, by importance**

1. **A trend of one left-out program still repeats its reason.** City Council alone shows the merged entry, then the same reason in seven lines that begin "No staffing measure". Housing Secretariat alone shows its 2022 reason twice. Nothing shown is wrong. The second list was there before this brief, and item 4 only merged the first. Suggested fix: when one left-out program is selected, show only one of the two lists (`staffNotes` in `Trend.tsx`).

**Not checked**

- A "Last updated" line for another day, except by reading the code.
- The live pages in a browser. I compared their files only.
- GoatCounter's settings, which only Henrik can see.
- Safari, Firefox and a real phone.

**Question for Henrik**

- **Fix the repeated reason?** Recommended: yes, with the next dashboard change. It isn't urgent.
