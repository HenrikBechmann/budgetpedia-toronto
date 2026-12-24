---
title: The dashboard on a phone, and two small fixes
status: done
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

Done 2026-12-24 (Claude Opus 5.6). Version 1.2.0, committed as f94fd33. The checks below are of the build from that commit.

**Deployed 2026-12-24,** about 04:11, after Henrik tried it on a phone and a fresh session reviewed it: "Last updated December 24, 2026", built from commit 84d01d2. Only that line of the front page changed after the review. The 41 checks of its use passed again on that build. All 19 live files match the local ones. The live dashboard opens without errors at a computer's size and at a phone's, checked with GoatCounter blocked. The review's five small faults on phones are still there, for the next dashboard change.

**To try it on a phone** on the same Wi-Fi, run this, then open `http://<the Mac's address>:5182/dashboard/`:

```sh
cd web/dashboard && npx vite --port 5182 --strictPort --host
```

The Cite window's Copy button does nothing there, because browsers allow that kind of copying only over https. It works on the live site. "Copy link to this view" works in both.

**What changed**

- **Items 1 to 6:** the phone view is in `PhoneView.tsx`, `phone.ts` and the end of `index.css`. `index.html` marks the page as a phone before anything is drawn. Larger screens get the same page as before.
- **Item 7:** the line in `about.md`. Nothing else in About changed.
- **Item 8:** a "No staffing measure" line is dropped only where the "Left out" entry gives the same reason for the same year. The Conservation Authority keeps two lines with the same words, because they cover different years (2019, and 2020 to 2026).

**Points marked †, for Henrik to judge on the phone**

| Point | As built |
|---|---|
| Which screens | Shorter side under 600 pixels |
| List's width | As wide as the screen, up to 448 pixels including its side bar; 340 when the phone is on its side |
| Results' width | One panel, and each Compare panel: the visible width. Trend: at least 660 pixels, and up to about 860 where the table needs it |
| Compare panels | Full height, with no scrolling inside them |
| Side bar | 28 pixels |
| Rows in the list | At least 40 pixels |
| Opens on | The results |
| "Settings" | The button's name, and a panel as wide as the screen |
| Top rows | The site's name and Overview on one row of 30 pixels, then a bar of 50: 80 in all |

**Choices of mine, beyond the Brief**

- **The list has its own side bar,** in the same place and colour as the other. The list scrolls by itself, so the main bar can't move it. While the list fills the screen, its bar covers the main one, and the reader sees one bar.
- **Trend is wider than 660 pixels where its table needs it.** At 660, the 2026 column was cut off and the table had to be scrolled by itself.
- **In Trend, the titles, notes and buttons stay in view** when the chart or table moves sideways. The chart's own title doesn't, because it's part of the picture.
- **Each chart is drawn twice on a phone:** once for the screen, and once out of sight at the old size. Save as PDF and "Save the chart" use the second one, so they don't change.
- **On its side, One panel shows the list and the results together,** so both buttons are marked.

**Checks,** in headless Chromium from the built files of f94fd33, with GoatCounter intercepted and nothing else allowed out:

- **Larger screens:** 26 pairs of screenshots, before and after (13 views at 1,400 pixels and at 820 × 1,180). None differ, apart from the version and date.
- **Phones:** 390 × 844, 360 × 740, 844 × 390 and 740 × 360, with touch, in the same 13 views. All 1,034 checks pass: text size, the page not scrolling, drags on both bars, on the content and from a button, nothing past the edge, the saved width of 515, and the same figures as at 1,400 pixels. For the trend charts, the check compares the table under the chart and the number of points, not each point's height.
- **Use:** 41 checks pass: names, arrows, every setting, the windows, turning the phone, Compare's panel B and reduced motion. An earlier run found that turning the phone on its side and back moved the view to the list. That's fixed.
- **Save as PDF:** 13 views against the last build, from the same phone. The page counts and text are the same, and each PDF differs only in the band of the version line.
- **Item 8:** City Council goes from 9 notes to 2, and the Mayor's Office from 6 to 2. The Housing Secretariat's 2022 reason shows once instead of twice. The Conservation Authority's 2019 reason is no longer repeated. The whole City still has its 4 entries. The downloaded tables are the same.
- **Visits:** one request a page, with nothing that the reader selected.
- The type check and the build pass. There are no console errors. Two kinds of warning from the chart library were there before.

**Not checked**

- **A real phone, and Safari.** No iPhone was tried. Emulation doesn't show how the scrolling feels.

**Notes that need a mouse** (out of scope here; a finger can't reach them)

- The reason behind an asterisk on an estimated staff count, in the staffing panel, the measurements and Trend. For one program, Trend also gives it in the notes.
- The asterisk in the list that marks a placement of our own, and its reason.
- Why a choice is greyed out: Break down, Measure, Per 100,000 and the groupings.
- Why no more rows can be ticked in Trend.
- The explanations on Copy link, Save as PDF and the A and B tags.

**What a skill should learn:** nothing for the data skills. For later dashboard work: compare pictures of the last build with the new one on every screen size that shouldn't change, and look at the pictures too. The checks passed while Trend's last year was still cut off.

## Review

**Result: passes. Nothing has to be fixed before the deploy.** All eight items work, and larger screens haven't changed. There are five small layout faults on phones. The first two are worth fixing soon, because people will see them on common phones. Reviewed 2026-12-24 by a fresh session (Claude Opus 5.6). Henrik has tried the phone view on their own phone and is happy with it.

**What I checked**

I wrote my own scripts for headless Chromium, used the built files, and compared them with a copy of the live site (1.1.1). I also looked at a sample of the pictures.

- **The files.** The build is from f94fd33, with nothing uncommitted. Only the dashboard's page, script and style sheet differ from the live site. All the data files are the same. The About text has only the approved change. The version is 1.2.0 in all three places. The type check passes.
- **Larger screens:** 12 views at six sizes (1,400 × 900, 1,000 × 700 and four tablet sizes), 72 pairs. Every element has the same place and size. Nine pairs had tiny differences in the pixels. I repeated seven of those, and the same build varies in the same way from run to run.
- **Phones:** the same 12 views at eight sizes, 96 in all, including sizes the Report didn't try (320 × 568, 667 × 375, 568 × 320 and 585 × 800). Text is at normal size, the page itself doesn't scroll, the pinned rows take 80 pixels, the page opens on the results, and the tables match the ones at 1,400 pixels. A saved list width of 515 has no effect and is kept.
- **Touch,** at four sizes. Drags on the top bar, on its buttons, on both side bars, on the list, on the results and on a chart all move the right thing.
- **Use.** Names slide to the right results, including Compare's panel B. Arrows and lens changes don't move the view. The settings I tried take effect at once, and the panel closes by its button. With "reduce motion" on, selections still land in the right place. Turning the phone and back keeps the selection and the place. Copy link works from the Settings panel, with a fallback when the browser blocks copying. The three dialogs fit the screen.
- **Save as PDF,** 10 pairs from a phone and one from a large screen. Page counts and text are the same. The pictures differ only in the version line and in the addresses, which carry my two test ports. It also works with the Settings panel open.
- **Save the chart.** Three charts saved from a phone, as PNG and SVG, match the last build's.
- **Item 8.** I compared 76 staffing trends, old and new, including the four programs named in the Brief. Every line that went was a "No staffing measure" line whose reason and year are still in the "Left out" entry. The whole City still has 4 entries. No table changed, and the downloads I compared differ only in the version and address lines. The Report's counts are right.
- **Visits.** One request each time the page opens, on a phone and on a large screen, with nothing about the selection. No other outside address was contacted, and there were no errors in the console.

**Findings, by importance**

None of these should stop the deploy.

1. **In Compare, the "Break down" buttons stay pinned, half hidden under the top bar.** On an upright phone they cover 61 pixels of the panels as you scroll down (20 at 430 pixels wide). The first row of buttons is cut in half. To see it: 390 × 844, `?v=1&mode=compare`, scroll down. Cause: `web/dashboard/src/index.css:346` makes them sticky so that they stay put sideways, which overrides line 343, and they keep the `top: 0` from line 256. Adding `top: auto` for `.rhead` there fixed it when I tried it in the browser. The Report's checks looked for things past the edge, not for this.
2. **The "Save the chart" menu is cut off at the left in One panel** at 320, 393 and 430 pixels wide, by 47 pixels. The start of each choice is hidden ("…icture (PNG)"), but both can still be tapped. It happens when the button is first on its row, because the menu opens to the left (`index.css:203`). Opening it to the right fixes those widths, but at 360 it would run about 14 pixels under the side bar. So check every width after changing it.
3. **In Compare, the measurements table scrolls sideways inside itself** on phones up to 390 pixels wide or so (72 pixels past the edge at 390, 102 at 360). Its last column is partly hidden until you drag the table. The Brief wanted one scroll area, and the Report doesn't mention this. Nothing is lost.
4. **Phones under 700 pixels long, held sideways, show two side bars.** On a 667 × 375 screen, such as an iPhone SE's, the list is 448 pixels wide, not 340, so its own bar shows beside the main one. The Report says that the list is 340 pixels wide when the phone is on its side, and that the reader sees one bar. Both are true only from 700 pixels. Everything still works.
5. **At 320 pixels wide, the staffing table in One panel runs 28 pixels under the side bar,** so the ends of the numbers are covered (`index.css:284`, `min-width: 20rem`). It fits from 360 pixels up. Very few phones are this narrow.

**Not checked**

- A real phone, Safari and Firefox. Henrik has tried their own Android phone. Nobody has tried an iPhone.
- A build from a clean copy. Only browser runs were cleared with Workboxes.
- The staffing trends of 11 programs whose names in the list include a service. My addresses for them didn't open.
- GoatCounter's settings, which only Henrik can see.

**Before the deploy:** the front page still says "Last updated December 23, 2026 (4)". Change it and commit, then build again, as the Brief says. That build will differ from the one I reviewed only in its date and commit.

**Question for Henrik**

- **When should findings 1 and 2 be fixed?** Decided (Henrik, 2026-12-24): deploy now, and fix all five in the next dashboard change.
