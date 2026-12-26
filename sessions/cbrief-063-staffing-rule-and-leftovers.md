---
title: The staffing rule for the City groupings, split bars, small leftovers, and the end of beta
status: done, reviewed 2026-12-26: passes
written: 2026-12-26
written_at: 04aa3ef
depends_on: cbrief-061 (its review's five findings), cbrief-062 (deployed together)
---

# cbrief-063: The staffing rule for the City groupings, split bars, small leftovers, and the end of beta

## Brief

**Goal:** a version of the dashboard ready to lose its "beta" label.

**Inputs:** `web/dashboard/src/`, `output/staffing.csv`, `ai-scripts/check_staffing.mjs`, and the review in cbrief-061.

**Approval:** Henrik, 2026-12-26, in the planner session: "I agree with all your recommendations. proceed with everything, then deploy". Henrik also proposed taking off the beta label. The planner agreed, if the dashboard passes tests in Safari's and Firefox's engines first.

**What to build:**

1. **When a program is whole.** In the City service groupings, a program counts as whole in a group that holds all of its direct service costs, because those are the only costs that the staffing measures use. Before, it had to hold every row with an amount.
2. **The bars of the average total** are split into pay and support, in the colours already used for them. This applies to the chart of the list in One panel.
3. **Five leftovers from cbrief-061's review:**
   1. In Trend with Staffing on and the City service groupings, a name with no figure in any year is plain text, not a link.
   2. A link doesn't keep a drill step that the new measure doesn't have, or a selection that isn't in the new year.
   3. In Compare with expenses as A and revenues as B, the first row of the measurements names both.
   4. A citation doesn't give the same explanation twice (the Housing Secretariat, 2022).
   5. In Compare with Staffing on, *Show* is greyed out.
4. **Already made on 2026-12-26, at Henrik's request,** and to be checked here: in the rows behind a figure, Source is the last column (f71106d), and its columns are last in the download too (67d08c9). The property tax page's last row names the special levies (04aa3ef).
5. **Beta:** set `STAGE` in `version.ts` to an empty string, only after the dashboard works in the Chromium, WebKit and Firefox engines.

**Checks:**

- Under the new rule, exactly these program-years change: P12 in 2023, P52 in 2024, P21 in 2025 and P56 in 2026. No other figure changes, in any lens.
- The two parts of each split bar add up to the average total shown.
- The four `.mjs` checks pass, and the type check.

**Out of scope:** the other six program-years with under 1% of their direct service costs in another group.

**Done when:** the checks pass, and each item has been seen in a browser.

## Report

Built in the planner session, 2026-12-26 (Claude Opus 5.6), with cbrief-062, as version 1.6.0.

**What was done:** items 1, 2 and 4, item 3 in part, and item 5.

**Not done, from item 3:**

- **3.2, second half** (a selection that isn't in the new year). The page keeps the reader's selection and says why there is nothing to show. Since cbrief-061 only the reader changes choices, so dropping the selection would go against that. The first half is done: a drill step that the new measure doesn't have leaves the address, and Back restores it.
- **3.5** (*Show* greyed out in Compare with Staffing on). *Show* does have an effect there: it switches the panels of amounts between table and chart.

**The brief was wrong about the program-years.** It said four would change. Only two do: P52 in 2024 (Toronto Police Service) and P56 in 2026 (TTC Conventional). P12 in 2023 (Corporate Real Estate Management) and P21 in 2025 (Toronto Fire Services) were already whole in one City group.

**Checks:**

| Check | Result |
|---|---|
| Staffing figures, old against new | 2,544 selections, and 4 differ: Community & People and Public & Community Safety in 2024, and Services & Payments and Streets, Parking & Transportation in 2026. Of 13,664 lists and trends, 52 differ, all because of those two programs |
| Names in a trend that lead to nothing | None, of 823 links |
| The two parts of each split bar | They add up to the total. No average pay or support is negative |
| The `.mjs` checks (three, not four) and the type check | All pass. `check_staffing.mjs` was changed to the new rule. Its third check also had a fault of its own, now corrected: it found a program's code by the rule for amounts. It now reads the code from the rows |

**Browsers:** Playwright's Chromium, Firefox and WebKit engines, 12 pages each at 1280 × 900 and 390 × 844. No page errors, console errors or failed requests. In each engine these also worked: a click on a name in a trend's table and in its chart, the tooltip and legend of the split bars, a change of measure with a drill step on, the rows dialog and its download, About, a citation, and a change of view. After that, `STAGE` was set to an empty string.

**Limits of the browser tests:** WebKit is Safari's engine, not Safari itself, and nothing was tried on a real iPhone. Playwright can't imitate a phone in Firefox, so the phone layout was seen in Chromium and WebKit only. At 390 pixels Firefox shows the computer layout, which is 950 pixels wide at least.

**Wording that Henrik hasn't approved one by one** (Henrik approved all of it afterwards, 2026-12-26: "the wording is fine, deploy when the review passes"): "A group has staffing measures only in the years when it holds all the direct service costs of each of its programs, because the City counts staff by program."; the bars' legend, "Average pay" and "Average support"; and "Expenses (A), revenues (B)".

## Review

Reviewed 2026-12-26 (Claude Opus 5.6), in a fresh session, on 27d7417 beside 04aa3ef, and item 4 on f71106d, 67d08c9 and 04aa3ef. The figures were recomputed with code of the review's own. Nothing outside the two Review sections was changed.

**It passes, with small findings. It's safe to deploy** with cbrief-062, whose review has two notes to correct first.

**Checked:**

- **The staffing rule,** from the rows in `output/`, the City service groupings and `output/staffing.csv`. Only two program-years become whole: P52 in 2024 (all 8 of its rows of direct service costs are in its group; the 2 others come to $0 net) and P56 in 2026 (all 12; the other row is −$2.5 million). None is lost. So the Report is right that the brief's four were wrong.
- **Old code against new:** 9,974 selections and trends. In One panel only the four that the Report names differ, and in trends only what comes from the same two programs. Public & Community Safety in 2024 now has 11,434.8 positions, and Streets, Parking & Transportation in 2026 has 17,166.8. Community & People in 2024 goes from 13,195 to 21,293, and Services & Payments in 2026 now has 21,623.1. Pay and support add up to the total everywhere, and none is negative.
- **Item 4:** the five source columns are last in the download, with no column lost, and Source is last in the dialog. The property tax page's row and its explanation both name the special levies.
- **The code:** the address and Back, the bars, the first row in Compare, and the version without "beta". No fault found.
- **The existing checks:** all pass, with the type check.

**Not checked:** nothing was opened in a browser, so the Report's browser results, its 823 links and its 13,664 lists and trends weren't repeated. The links were sampled (see cbrief-062).

### Findings

1. **Low: two items weren't done.** The second half of 3.2, and 3.5. The reasons given are sound, but they change an approved brief, so Henrik should confirm them.
2. **Low: the changelog's example could name all the groups.** It gives two of the four. Community & People in 2024 already had figures, and they changed by 8,098 positions, which "now have figures" doesn't cover. Suggested: "The figures for Community & People in 2024 also changed." (`CHANGELOG.md`, 2026-12-26, "More groups in the City service groupings")
3. **Low: the Report doesn't say what the skill should learn** (README, rule 4).

Henrik still has to approve the wording that the Report lists.
