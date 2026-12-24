---
title: Five small layout faults on phones, and one wording fix
status: done
written: 2026-12-24
written_at: 4a91aac
depends_on: none
---

# cbrief-054: Five small layout faults on phones, and one wording fix

## Brief

**Goal:** on a phone, nothing in the dashboard is cut off, covered or half hidden, and one scroll area moves everything. Computers and tablets keep the layout they have now.

**Why:** the review of [cbrief-053](cbrief-053-phone-view.md) passed the phone view, and found five small layout faults in it. They are live in version 1.2.0. The review gives the measurements and how to see each one.

**Approval:** Henrik decided on 2026-12-24 to fix all five in the next dashboard change. The review tried a fix for item 1. The ways to fix the others are proposals from the code, and haven't been tried. Points marked † are choices made while writing this brief. List them in the Report, so that Henrik can judge them on their phone.

**Inputs:** the Review section of `sessions/cbrief-053-phone-view.md`, and in `web/dashboard/src/`: `index.css` (the phone view is at the end), `Chart.tsx` (`Save the chart`), `Metrics.tsx`, `Staff.tsx`, `PhoneView.tsx`, `App.tsx`. Line numbers below are those of 4a91aac.

### The five faults

1. **In Compare, the "Break down" buttons stay pinned, half hidden under the top bar.** They should scroll away with the rest, and still stay put when the view moves sideways. The rule at `index.css:346` makes them sticky, and they keep `top: 0` from line 256. Adding `top: auto` for `.rhead` there worked in the review. The same rule covers Trend, so check its "Break down" buttons too.

2. **The "Save the chart" menu is cut off at the left in One panel,** at 320, 393 and 430 pixels wide. It always opens to the left of its button (`index.css:203`). Opening it always to the right would put it under the side bar at 360. So place it when it opens†: next to its button, and moved sideways as far as needed to stay inside the panel. It must be whole at every width, in One panel, both Compare panels and Trend.

3. **In Compare, the measurements table scrolls sideways inside itself** on phones up to about 390 pixels wide. Make it fit instead†:
   - Each measure's name goes on a line of its own, across the table.
   - Below it, three columns: A, B, and "A less B" with "Change" under it.
   - Do the same for the table below it, "By …, largest differences first".
   - Keep the text at its full size, and every figure and heading that's there now. Screen readers must still read both as tables, with their headings.

   If it can't fit at 320 pixels, say so in the Report. Don't shrink the text.

4. **Phones under 700 pixels long, held sideways, show two side bars.** The list stops at 448 pixels, so its own bar shows beside the main one. Below 700 pixels, make the list as wide as the screen†, so that its bar covers the main one, as it does upright. From 700 pixels, nothing changes: the list is 340 pixels wide, beside the results. The code that works out where the view is, in `PhoneView.tsx`, measures the page, so it should follow. Check it. Correct any comment that gives the old width.

5. **At 320 pixels wide, the staffing table in One panel runs under the side bar.** It has a least width of 20rem (`index.css:283`). Drop that on phones.

### One wording fix, at every size

Added 2026-12-24, before the brief ran (Henrik, 2026-12-24: "the bars expand -- just needs wording. good").

When a panel shows a chart, the line above it says "By program; click a row to look inside it", but a chart has bars. With a chart, say "click a bar to look inside it". With a table, keep "click a row". The sentence is at `Panel.tsx:88`, which serves One panel and both Compare panels. In the About text (`about.md:9`), "Click a row to look inside it" becomes "Click a row or a bar to look inside it".

**One more thing to look into.** At 568 × 320, in Trend as a chart, three sideways drags didn't move the view in a check that was stopped before anyone looked into it. Two started near the list's right edge, and one on the top bar's grip. The finished review found no such fault, so the check itself may be wrong. Find out which. If it's a fault, fix it if the fix is small. If not, describe it in the Report.

**Version:** 1.2.1, in `package.json` and `package-lock.json`.

**Checks**

Write them so that they would have caught the five faults. Run them on the 1.2.0 build first, and confirm that they fail there.

- **Sizes:** 320 × 568, 360 × 740, 390 × 844, 393 × 852, 430 × 932 and 585 × 800 upright; 568 × 320, 667 × 375, 740 × 360 and 844 × 390 sideways. All with touch.
- **Views:** One panel, Compare and Trend, with Amounts and Staffing, as a table and as a chart. Look at the pictures too, at the top and scrolled down, because the checks of cbrief-053 passed while these faults were there.
- **At every size and view:**
  - with the view scrolled down, nothing shows half hidden under the top bar;
  - nothing scrolls sideways inside the results, apart from the scroll area itself (tables inside the dialogs still may);
  - nothing runs under the side bar, and exactly one side bar shows;
  - the "Save the chart" menu is whole when open, and both choices work.
- **Long names and large figures:** check the measurements with a long program name on each side, and with staffing measures.
- **What worked still works:** names slide to the right results, including Compare's panel B; arrows don't move the view; turning the phone keeps the selection and the place; text is at its full size; the page itself doesn't scroll.
- **The wording fix:** "click a bar" with a chart, "click a row" with a table, in One panel and both Compare panels, and a click on a bar does open it.
- **Figures:** the same address shows the same figures as at 1,400 pixels, and the measurements table has the same figures as in 1.2.0. The downloaded tables don't change.
- **No change on larger screens:** at 1,400 × 900 and 820 × 1,180, screenshots before and after are the same apart from the version, the date and the wording fix.
- **Save as PDF and "Save the chart",** from a phone, match the last build's.
- **The page still sends one visit request,** with nothing that the reader selected.
- The type check and the build pass, with no console errors.

**Slot:** Workboxes has priority on this machine. Ask its planner before any build or browser run, and check `ps` just before starting. Block goatcounter.com in any browser that opens the live site.

**Out of scope:**
- A true phone layout, with the list and the results as separate screens.
- Notes that show only when a mouse hovers. cbrief-053's Report lists them.
- The front page, apart from its "Last updated" line at the deploy, and any change to figures, `output/` or `mappings/`.

**Done when:** the checks pass, the work is committed and the dashboard is built. Then Henrik tries it on their phone, and a fresh session reviews it. If an iPhone is within reach, try Safari there too: nobody has yet. To reach the build from a phone on the same Wi-Fi, run this, then open `http://<the Mac's address>:5182/dashboard/`:

```sh
cd web/dashboard && npx vite --port 5182 --strictPort --host
```

Deploy only when Henrik says so, after changing the front page's "Last updated" line, committing it and building again. A second deploy on the same day needs a number beside the date.

## Report

Done 2026-12-24 (Claude Opus 5.6). Version 1.2.1, committed as 46e2e9b and built from it. **Not deployed.** All five faults are fixed, and so is the wording.

Two approved wording changes to `about.md`, on Compare and on Alex Freeman's page, were committed after this build by another session. The build doesn't have them, and the deploy's new build will. The dev server below shows them.

**To try it on a phone** on the same Wi-Fi, run this, then open `http://<the Mac's address>:5182/dashboard/`:

```sh
cd web/dashboard && npx vite --port 5182 --strictPort --host
```

**What changed**

1. **"Break down" buttons** scroll away with the rest, in Compare and in Trend, and still stay put when the view moves sideways.
2. **"Save the chart" menu** is whole at every size checked, in One panel, both Compare panels and Trend.
3. **Measurements table,** and the one below it, fit without scrolling sideways, at 320 pixels too. The text is at its full size, and every figure and heading is still there. Both tables carry labels that keep them tables for screen readers.
4. **Phones under 700 pixels long, held sideways,** show one side bar. `PhoneView.tsx` needed no change.
5. **The staffing table** no longer runs under the side bar at 320 pixels.
6. **Wording:** "click a bar" with a chart, "click a row" with a table, and the line in About.

The code is in `index.css`, `Chart.tsx`, `Metrics.tsx`, `Panel.tsx` and `about.md`.

**Points marked †, for Henrik to judge on the phone**

| Point | As built |
|---|---|
| Where the "Save the chart" menu opens | Next to its button, moved sideways as far as needed to stay inside the panel |
| Measurements | Each measure's name on its own line. Below it, A, B, and "A less B" with "Change" under it |
| List, on a phone under 700 pixels long held sideways | As wide as the screen. From 700 pixels it's still 340, beside the results |

**Choices of mine, beyond the Brief**

- The menu opens above its button, as before, but below it where the top bar would cover it.
- The menu closes when the phone is turned, because its place no longer fits.
- In Trend, the menu opens over the notes below it. They covered it at first.

**A question for Henrik: some charts still cut off an amount at the right edge on narrow phones.** 1.2.0 does the same. The names, the amounts and the shortest bar don't all fit. Mending it means changing how the chart is drawn, so I left it. The table shows every amount in full.

| Phone's width | What is cut, in the views tried |
|---|---|
| 320 | Up to 12 pixels in One panel and 21 in Compare, such as the end of "$9,511.4M". A negative amount can also touch its name, as in "Offsets −$156.1M" |
| 360 | 1 pixel in One panel, 5 to 6 in Compare |
| 844, sideways | 2 pixels of a number on the axis, in one view |
| 390, 430, 568, 585 and 740 | Nothing |

**The three drags that didn't move the view** aren't a fault in the dashboard. At 568 × 320 and 390 × 844, a sideways drag on the list, the chart or the top bar's grip moves the view, in 1.2.0 and in 1.2.1. Only the blue side bars don't respond, because they move the page up and down only. The two drags near the list's right edge probably started on its side bar. I couldn't make the drag on the grip fail, so its cause isn't known.

**Checks,** in headless Chromium, with GoatCounter intercepted and nothing else allowed out. Except where noted, they are of the build from 46e2e9b.

- **Layout:** 3,237 checks, at the ten sizes and in 17 views, with long names and staffing measures. 1.2.0 fails 1,074 of them, and all five faults are among those. 1.2.1 fails none. These checks don't cover the cut amounts above, which I measured separately.
- **Use:** 142 checks at four sizes, all pass. They cover sliding to the results and to panel B, the arrows, both buttons, a tap on a bar and on a row, turning the phone, and closing the menu.
- **Figures:** the same as in 1.2.0, and on phones the same as at 1,400 pixels. The downloaded tables are the same apart from their address and date.
- **Larger screens:** 22 pairs of screenshots at 1,400 × 900 and 820 × 1,180, with the wording and date masked. 21 are identical. In the other, 34 pixels differed faintly. Taken again eight times with each version, all 16 were identical, so it's noise.
- **From a phone:** the saved PNG and SVG charts are the same, leaving out the drawing's internal numbering. The PDFs have the same text and number of pages. Six of 33 pictures of the printed page differ, by 3 to 2,913 pixels out of millions. 1.2.0 compared with itself does this too. I looked at one pair, and saw no difference.
- **Visits:** one request, with nothing that the reader selected.
- **Type check and build** pass, with no console errors.
- **Pictures looked at,** from a test build with one style rule fewer: One panel, Compare and Trend at 320, 390, 568 and 844, at the top and scrolled down. The rule keeps "A less B" and "Change" together under a long heading. I checked it by itself at 320 and 390.

The first run of the use checks on the final build had 6 failures out of 142, all on the "Select" and "Results" buttons. The check had read the position before the slide began, because the computer was busy. It now waits, and passed twice under a similar load, with slides arriving in under half a second.

**Not checked:** a real phone, an iPhone, Safari or Firefox. A browser too old for the shared columns (`subgrid`) gets three equal ones, which I didn't try. A screen reader itself wasn't tried either, only what the browser hands to it.

**What a skill should learn**

- Run a layout check on the version with the known faults first. If it doesn't fail there, it can't be trusted.
- When a check fails, find the cause before changing the code or running it again. Here most failures were the check's own.
- Compare the old version with itself before calling a small difference in a picture a change.

## Review

_(added by a fresh session)_
