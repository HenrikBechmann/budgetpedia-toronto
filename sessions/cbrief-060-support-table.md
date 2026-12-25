---
title: "How the budget adds up to the property tax": a one-page view in the dashboard, for one year or two
status: draft, not ready to run (Henrik is still changing the design in pbrief-018's session, 2026-12-25). Then waiting on Henrik's OK for the rules in part 1, and on cbrief-058's review and deploy
written: 2026-12-25
written_at: 612a287
depends_on: pbrief-018 (done, approved 2026-12-25), cbrief-058
---

# cbrief-060: How the budget adds up to the property tax

## Brief

**Goal:** one page in the dashboard shows, for the whole City, what each group needs from taxes and general revenue, what the corporate accounts provide, and the property tax that pays the rest. It works for one year, or for two years side by side.

**The design is [pbrief-018](pbrief-018-support-table.md)'s,** in its Report and Approval. This brief says how to build it, and doesn't repeat it. The mock-up, [notes/2026-12-25-support-table-mockup.html](../notes/2026-12-25-support-table-mockup.html), version B, shows the layout and has the full wording of the notes. Version A isn't built.

**The design may still change** (2026-12-25): Henrik is still working on it in pbrief-018's session. Check this brief against the final design before it runs.

**Approval:** Henrik approved all eight recommendations and the wording on 2026-12-25 ("yes to all eight recommendations and the wording"). Still to be approved, and recorded here before any code: the rules that sort the corporate accounts' rows into 12 parts. Words that aren't in the design, such as the tab's name, are the planner's: list them in the Report.

**Inputs:** `output/{year}.normalized-budget.csv`; `mappings/program-organization.csv`, `program-filters.csv` and `codes.programs.csv`; the price and population tables that the dashboard uses; `scripts/export_dashboard.py`; and in `web/dashboard/src/`: `App.tsx`, `url.ts`, `data.ts`, `model.ts`, `Dialogs.tsx`, `PhoneView.tsx`, `about.md` and `index.css`. Also `web/public/index.html`.

**New files:** `mappings/support-parts.csv`, `mappings/support-successors.csv`, `mappings/support-notes.csv`, `scripts/export_support.py`, and a view in `web/dashboard/src/`.

### 1. The mappings, so that nothing is fixed in code

- **`support-parts.csv`:** the rules for the corporate accounts' 12 parts, from the table in pbrief-018's Report: the part, its order, its side (in or out), its column (costs or revenue, set aside, drawn), what it matches, the years, the reason, the source and the status.
- **`support-successors.csv`:** for a program found only in earlier years, the program whose group it takes. One row now: `P13` takes the group of `P12`.
- **`support-notes.csv`:** the six dated notes in the mock-up, with their kind (break or period), years, source and status. Social housing also needs its condition: only when the earlier year is 2021 or before and the later one is 2024 or after. The notes that always show, or show for one year, two years or a choice of dollars, can stay in the page's code, with their amounts worked out from the data.
- **Groups come from `program-organization.csv`:** the area, or "Agencies" for every agency. The rate-supported programs come from `program-filters.csv`, and the corporate accounts from the group of that name. So a change in those files changes this page too.

### 2. The figures

- `scripts/export_support.py` works out each program's three figures for each year (costs beyond its own revenue, set aside, drawn from reserves), the 12 parts, the property tax, and the special levies. It writes one small file for the dashboard, which `export_dashboard.py` includes, so that the page doesn't have to load eight yearly files.
- It stops, and writes nothing, if any of these fails, in any year:
  - every row of the year is used once
  - the groups, the corporate accounts, the rate-supported programs and the property tax add up to zero, within a dollar
  - the 12 parts add up to the corporate accounts' three figures
  - every program has a group, or a successor with one, in every later year
- Keep each figure to the cent, and round only on the page.

### 3. The page

- **Its own address,** `?view=property-tax`, with the year, the year compared with, the choice of dollars and the opened rows in the address, so that Back, bookmarks and copied links work. A year that can't be used, or an unknown row, falls back quietly, as elsewhere. Links made before still open what they did.
- **A tab in the header,** beside "Overview" and "Dashboard". The planner's suggestion for its name: "Property tax". The Select panel, the settings bar and the other views aren't shown on this page.
- **Choices at the top:** the year, "Compare with" (an earlier year, or nothing), and the dollars. The page opens on 2026, by itself, in dollars as budgeted.
- **Rows that open** are buttons, with `aria-expanded`, and work from the keyboard. "Open all" and "Close all" are there too.
- **It's a real table,** with row and column headings that a screen reader can use. On a phone, each row's middle figures move under its name, as in the mock-up, without losing those headings. The page doesn't scroll sideways at 320 pixels.
- **Nothing is negative.** A surplus is in words, such as "provides 16.1" or "surplus of 5.0". Check the opened groups in two years, and Development and Growth Services in 2020 and 2021.
- **"Download the table"** gives the rows shown, opened or not, with plain numbers, the unit, and the same heading lines and `produced_on` date as the other downloads. **"Cite"** and **the link to this view** work as elsewhere.
- **Print:** with the rows closed, one letter page, for one year or two, from a computer and from a phone. With rows opened it may take more, without cutting a row in half.

### 4. The front page and About

- The front page links to this page, near the chart. Suggested words: "How the budget adds up to the property tax: what each part of the City needs, and who pays, on one page." The deploy changes the "Last updated" line, not this brief.
- About gains a short section: what the page shows, that it's approved budgets and one pool of taxes, how the City's groups are used in two years, and links to the three new mapping files.

**Version:** 1.5.0.

**Checks**

- **Every figure** for every program, group and part, in all eight years, against `output/` with a separate script, and against the mock-up. Explain any difference.
- **All 28 pairs of years,** in all three kinds of dollars: every pair adds up to both years' property tax, and every change is the later figure less the earlier one.
- **The remainder** for each program is the same as the dashboard's "Taxes and general revenue" under "Where all the money comes from".
- **The checks in part 2 fail when they should:** try each with a broken copy of a mapping, outside the repository.
- **Notes:** list which ones show for each year and each pair, against `support-notes.csv`.
- **On the page:** at 320, 360, 390 and 430 pixels upright, 844 sideways, a tablet and a computer, with rows closed and open. Keyboard, Back and Forward, a copied link, the download, "Cite" and printing.
- **Nothing else moved:** the other views' figures, downloads and links are the same as in the version before.
- The type check and the build pass, with no console errors.

**Machine time:** Workboxes has priority on this machine. Ask its planner, through ours, for a time before builds, dev servers or browsers. Run one browser at a time. Never use ports 8080 or 9223.

**Out of scope:** "what if"; the function groupings as rows; a yearly PDF or `.ods`; any change to `output/`; and deploying, which waits for Henrik.

**Done when:** the checks are in the Report with their numbers, and the work is committed. A fresh session then reviews it, and it's deployed when Henrik says.

## Report

## Review

_(added by a fresh session)_
