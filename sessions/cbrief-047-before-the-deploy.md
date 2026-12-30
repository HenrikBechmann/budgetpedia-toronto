---
title: Five small changes before the deploy, from the joint review and Henrik
status: done
written: 2026-12-23
written_at: 8786c40
depends_on: cbrief-042 to cbrief-046
---

# cbrief-047: Five small changes before the deploy

## Brief

**Goal:** the wording faults that the joint review of cbrief-042 to cbrief-046 found are fixed, with the header fault from cbrief-046 and a menu that Henrik noticed, and the dashboard is built again, ready to deploy.

**Approval:** Henrik, 2026-12-23: "approved as written, make all five changes and rebuild".

1. **A note under the staffing trend by functions** (cbrief-043's Review, finding 1). Where a group has dashes because it holds only part of a program: "A group has staffing measures only in the years when it holds every service of each of its programs, because the City counts staff by program." Also in the downloaded table. The table of dashes stays.
2. **The code's licence.** "The code is under the MIT licence." at the end of "Our work", on the front page and in About.
3. **Citations.** The sentence about the revision number shows only on a citation that has one, so not on staffing citations (cbrief-042's Review, finding 1).
4. **The header** stays on one row when copying the link fails (cbrief-046's Report). The address box shrinks instead.
5. **The "Save the chart" menu** closes on a click outside it, and on Escape. Henrik, 2026-12-23: "The save the chart popup menu should close when clicking outside of it, no?"

**Checks,** on the build, in a headless Chromium:
- The note shows by functions in both groupings, and in the download, and never in the other lenses.
- The sentence on revisions shows for an amount and a trend of amounts, and not for the staffing citations.
- The header is as high at 950 and 1080 pixels with the address box as without it, and nothing overlaps.
- The menu closes on an outside click, including one on the chart, and on Escape. Both formats still save.
- The front page and About have the licence sentence. No page or console errors.
- The type check passes, and the version line has no "+".

**Out of scope:** the review's minor findings, any change to `output/`, `mappings/` or `data/`, and deploying.

**Done when:** the checks are in the Report, and the changes are committed and pushed.

## Report

- **Model and usage:** Claude Opus 5.6 (Claude Code), in the planner session. The last `/usage` reading, just before this work, was 66% of the week and 98% of Fable.
- **Built:** all five changes, in commits a8acc50 and e9c8121. The dashboard was built from e9c8121 at 11:29 EST. Not deployed.
- **Check results:** every check in the Brief passes on that build, in a headless Chromium. There were no page or console errors.
  - **The note** shows in both function groupings, as a table and as a chart, for a single domain, and in the downloaded table. It doesn't show by program, by org units or by inputs.
  - **The revision sentence** shows when citing an amount and a trend of amounts, and not for the three kinds of staffing citation.
  - **The header** is 46 pixels high at 800, 950, 1080, 1100 and 1400 pixels, with and without the address box, and nothing overlaps. The box shrinks to 116 pixels at the narrowest, with the address selected.
  - **The menu** closes on a click on the page, on the chart and on the chart's own menu, and on Escape, which puts the focus back on its button. Both formats still save.
  - **The licence sentence** is on the front page and in About. The version line has no "+".
- **A fault found and fixed on the way:** the first build (11:11, from 0f2ed5f) showed the note only with the City service groupings. The Budgetpedia groupings have a program level, which the first version of the test took to mean another lens. It now goes by the lens's key, the service code.
- **Known, left as is:** by functions, "All three" for the whole City shows the note too, though that view has no dashes. The note is true there, but not needed. Hiding it is a small change for a later build.
- **What the brief got wrong:** nothing.
- **Left out, and why:** nothing.
- **Slots:** 11:11:01 to 11:12:02 and 11:29:10 to 11:29:40, both agreed with Workboxes. Port 5191 was free after each.
- **Not checked:** Safari, Firefox and a real phone. No fresh session has reviewed these five changes.
- **Decisions still needed from Henrik:** when to deploy.
- **What the skill should learn:** nothing.

## Review

This brief was never reviewed by itself. That is accepted (E-41, Henrik, 2026-12-30): its five changes are small, and later reviews looked at the same screens.
