---
title: Five small changes before the deploy, from the joint review and Henrik
status: running 2026-12-23, in the planner session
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
