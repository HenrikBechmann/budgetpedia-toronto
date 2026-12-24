---
title: The dashboard on a phone, and two small fixes
status: queued
written: 2026-12-24
written_at: 6dede96
depends_on: none
---

# cbrief-053: The dashboard on a phone, and two small fixes

## Brief

**Goal:** on a phone, the dashboard opens at a size people can read, and one finger is enough to move around it. Computers and tablets keep the layout they have now.

**Why:** Henrik's screenshot from his phone (Android, 2026-12-24) shows the whole 1,000-pixel page shrunk to fit the screen. The script in `web/dashboard/index.html` sets that width but no opening zoom. On a screen about 400 pixels wide, the 15-pixel text comes out at about 6. Two things also catch a finger: the list scrolls inside itself, and the dividers take the drag. In the screenshot the list is about 515 pixels wide, and the default is 340, so the divider had probably been moved.

**Approval:** Henrik proposed the scroll area and its coloured scroll bars on 2026-12-24, then approved this brief "with the additions and small fixes". The additions are the jump between the two halves (item 4) and the settings within reach (item 5). The two small fixes (items 7 and 8) were approved on 2026-12-23. Points marked † are details chosen while writing the brief. List them in the Report, so that Henrik can judge them on his phone.

**Inputs:** `web/dashboard/index.html`, and in `web/dashboard/src/`: `index.css`, `App.tsx`, `Outliner.tsx`, `Splitter.tsx`, `Trend.tsx` and `about.md`.

### The phone view

1. **When it applies.** On screens whose shorter side is under 600 pixels†, in either orientation. Larger screens keep today's behaviour, including the fixed 1,000-pixel page on small tablets. On phones, use the device's own width at normal size, and leave pinch-zoom on.

2. **One scroll area, the size of the screen.** It holds the list on the left and the results on the right, and scrolls both ways. Its height follows the browser's bars as they come and go (`dvh`).
   - **Widths†:** the list, and the results in One panel, are each as wide as the visible area, up to about 420 pixels for the list. In Compare, each panel is as wide as the visible area, side by side. Trend keeps at least 660 pixels. If the list and the results both fit, as they may with the phone on its side, nothing needs to scroll sideways.
   - **The list** stays in view when the results scroll up and down, and keeps its own scrolling.
   - **The compare panels** show at full height, with no scrolling inside them†.
   - **The dividers** are off. A width saved earlier in that browser is ignored, and isn't overwritten.

3. **The scroll bars for fingers.** Both are in a clear colour from the site's palette, and always visible.
   - **Top bar:** pinned to the top of the screen, for moving sideways. It also holds the buttons in items 4 and 5. A drag that starts on a button still scrolls.
   - **Side bar:** one, pinned to the right edge of the screen, about 28 pixels wide†, for moving up and down. It must not cover any content.
   - **Use the browser's own scrolling,** with its momentum, not scripted dragging. Bars placed inside the scroll area with `position: sticky` should do this, because a finger on them scrolls the area. If that doesn't work, say why in the Report before scripting it.

4. **The jump.** Two buttons in the top bar, "Select" and "Results", slide the view to each half. The one in view is marked.
   - Tapping a name in the list selects it, then slides to the top of the results. In Compare, it slides to the panel being selected for.
   - The arrow beside a name only opens or closes it, so people can look through the list without leaving it. Make the arrows and rows big enough for a finger, about 40 pixels high†.
   - Changing the "Select" lens or its grouping doesn't slide.
   - The page opens on the results†, so that visitors and shared links show figures first.
   - With the device's "reduce motion" setting on, jump instead of sliding.

5. **The settings.** A third button in the top bar, "Settings"†, opens a panel as wide as the screen, with every control now in the settings bar, wrapped to fit. It also holds Copy link to this view, Save as PDF and About. It closes by its own button, and choices take effect at once. The site's name and the Overview link stay on one thin row at the top†. Together the pinned rows take no more than about 96 pixels.

6. **Everything else on a phone.**
   - The "Break down" buttons wrap within the results.
   - The dialogs (See the rows, Cite and About) fit the screen, and their wide tables scroll inside them.
   - Drop-down lists and text boxes use at least 16-pixel text, because Safari on iPhones zooms in on smaller ones.
   - Save as PDF gives the same content and layout as before.

### The two small fixes

7. **About** (`about.md`, "Where the counts come from"): "Some programs' approved budget notes give the split" becomes "Some programs' budget notes give the split". Solid Waste's 2020 count comes from staff's version, and the TTC's 2022 count from staff's 2023 note. Change nothing else in About.

8. **A staffing trend of one left-out program** (`staffNotes` and `StaffNotes` in `Trend.tsx`): show its reason once. Keep the "Left out of both the positions and the dollars" entry, and drop a "No staffing measure" line only where that entry already gives the same reason for the same year. Keep any other "No staffing measure" line.

**Version:** 1.2.0, in `package.json` and `package-lock.json`.

**Checks**

- **No change on larger screens:** at 1,400 pixels and at a small tablet's size (820 × 1,180), screenshots of One panel, Compare and Trend, before and after, are the same apart from the version and date.
- **On an emulated phone with touch** (390 × 844 and 360 × 740, and one on its side), in all three views, with Amounts and Staffing, as a table and as a chart:
  - text shows at its full size, and the page itself doesn't scroll, only the scroll area;
  - a drag on the top bar moves sideways, and a drag on the side bar moves up and down, including where the list or a chart fills the screen;
  - a tap on a name lands on the right results, and a tap on an arrow doesn't move the view;
  - every setting can be reached and works, and nothing is covered by a bar;
  - turning the phone keeps the selection and leaves nothing cut off.
- **Figures:** the same address shows the same figures on the phone and at 1,400 pixels.
- **Saved widths:** a saved list width of 515 doesn't affect the phone view, and is still there afterwards.
- **Save as PDF** from the phone view matches the one from the last build.
- **Item 8:** City Council, the Mayor's Office, the Toronto and Region Conservation Authority and the Housing Secretariat each show every reason and year they showed before, once. The whole City's note still has its 4 entries, and the downloaded tables don't change.
- **The page still sends one visit request,** with nothing that the reader selected.
- The type check and the build pass, with no console errors.

An emulated phone doesn't show how scrolling feels, or how Safari behaves. **Henrik's own phone is the real test.** Before the deploy, he runs the dev server so that his phone can reach it over the same Wi-Fi, then opens `http://<the Mac's address>:5182/dashboard/`:

```sh
cd web/dashboard && npx vite --port 5182 --strictPort --host
```

If an iPhone is within reach, try Safari there too. If not, say in the Report that it wasn't tried.

**Slot:** Workboxes has priority on this machine. Ask its planner before any build or browser run, and check `ps` just before starting. Block goatcounter.com in any browser that opens the live site.

**Out of scope:**
- A true phone layout, with the list and the results as separate screens. Henrik decides on it after trying this one.
- Notes that show only when a mouse hovers, such as the reason behind an asterisk. A finger can't reach them. List the ones you find in the Report.
- The front page, which already fits a phone, and any change to figures, `output/` or `mappings/`.

**Done when:** the checks pass, the work is committed and the dashboard is built. Then Henrik tries it on his phone, and a fresh session reviews it. Deploy only when Henrik says so, after changing the front page's "Last updated" line, committing it and building again.

## Report

_(added by the session that runs it)_

## Review

_(added by a fresh session)_
