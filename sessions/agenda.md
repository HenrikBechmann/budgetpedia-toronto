# Agenda

What the daily planner session works from: open questions, what comes next, and ideas that aren't ready for a brief. Remove an item once it's settled and recorded in a brief, a mapping or the skill. Older versions, with the settled items in full, are in this file's git history.

Last updated: 2026-12-24

## Carryforward from Wednesday, December 23, 2026

For the next planner session. Name it starting with "Budgetpedia Agenda". Read this first. The carryforwards below still hold where this doesn't replace them.

**Where things stand.** The dashboard is public at https://budgetpedia.ca/dashboard/ and was last deployed on December 24 at about 04:11, from 84d01d2 (version 1.2.0). cbrief-044 to cbrief-053 are done, and their sessions may be archived. A fresh session reviewed cbrief-048 and cbrief-049: both pass. The front page says "December 24, 2026": change it on every deploy.

**Done and deployed December 23:** [cbrief-051](cbrief-051-counts-from-approved-notes.md) (13 staff counts from the approved budget notes) and [cbrief-052](cbrief-052-review-fixes.md) (the visits notice, and four small fixes). The planner recomputed the staff figures: only Parks, Forestry and Recreation 2020 changes, and our estimated share is 26.0% in 2020 and 40.0% in 2021 (the Brief's 45% was the planner's error). A fresh session reviewed both on December 23 (ee87273): both pass.

**December 24: [cbrief-053](cbrief-053-phone-view.md)** (the dashboard on a phone, and the two small fixes approved on December 23) is live as version 1.2.0. A fresh session reviewed it (c28c673): it passes, with five small layout faults on phones.

**Next: run [cbrief-054](cbrief-054-phone-faults.md)** ("run the next cbrief"). It fixes those five faults, as Henrik decided on December 24. Then Henrik tries it on a phone, a fresh session reviews it, and it's deployed when Henrik says.

**Waiting for Henrik:** nothing.

**Small dashboard fixes waiting, for the next dashboard brief:**
- **"Click a row" under a chart** (Henrik, 2026-12-24, on the live 1.2.0). When One panel shows a chart, the line above it still says "By program; click a row to look inside it." A chart has bars, not rows. The bars do take clicks (`web/dashboard/src/Panel.tsx:121`). Only the words are wrong: line 88 writes the same sentence for the table and the chart. Proposed, for Henrik to approve: "click a bar to look inside it" when the chart shows. Check Compare's panels too, and the About text's "Click a row to look inside it" (`about.md:9`).

**After that:**
- Activity matching, small multiples, and the combined table of all eight years.
- The TTC's split between its two programs: use the budget book's Wheel-Trans total instead of the split by pay? Decide it when 2027 is prepared (cbrief-050, question 2).
- The `prepare-staff-positions` skill has been tested on 2020 only. Its first real use will be 2027.

**Not checked by anyone:** the dashboard in Safari, in Firefox and on an iPhone. Henrik has tried cbrief-053's build on an Android phone.

**Drive:** all 325 source files are there (December 23).

**Usage:** 66% of the week and 98% of Fable at the last reading. Both reset on Sunday, December 27, at 12:00 AM. Use Opus until then. Ask about a cap for the new week.

**Workboxes** has priority on this machine. Ask its planner before any build, browser or full-CPU script, and check `ps` just before starting.

## Carryforward from Tuesday, December 22, 2026

For the next planner session, Wednesday December 23. Name it starting with "Budgetpedia Agenda". Read this first. The carryforward from December 21 below still holds where this doesn't replace it, and its paragraphs from "Matching names across years" to "Alex Freeman's analysis" are December 22's decisions in full. Two planner sessions ran on December 22, the second ("Budgetpedia agenda for Tuesday December 22 (2)") from the afternoon; this is its close.

**Where things stand.** Everything is committed and pushed (e59bb52 is the last brief commit). The dashboard is built from e59bb52 in `web/public/dashboard/` (rebuilt 15:56), and **not deployed**: deploy only when Henrik says. All of these are done, with Henrik's approvals recorded in each brief, and their sessions may be archived:
- [cbrief-040](cbrief-040-codes-in-trends.md) (codes in trends) and its review; [cbrief-041](cbrief-041-trend-chart-fixes.md) (trend chart fixes) and its fresh check (03c3376, nothing blocking).
- [pbrief-015](pbrief-015-functions-lens-2019-2025.md): every service with money placed in both function groupings, 2019 to 2026; placements approved (a3d4473).
- [cbrief-042](cbrief-042-staffing-measures.md): staffing measures (operating positions, pay and support per position) for whole programs, groups and the City, in One panel, Compare and Trend; new `output/staffing.csv`; the six budget-note splits and the TTC's 2022 count moved into the staff tables; the three small fixes ("View Fullscreen" removed, a disabled control's name greyed, the "…" button kept under the sticky bars). Henrik added the parking tag operations: Non-Program Expenditures' 394 positions show as their own line, with no ratio and in no total, because P30's pay also holds central benefit, sick pay and separation accounts; the whole-City figures stay as pbrief-011's trial gave them (option A). About "Staffing measures" and the CLAUDE.md lines approved.
- [cbrief-043](cbrief-043-functions-lens.md): the "By functions" lens with a Grouping choice (Budgetpedia, the default; City service groupings), 2019 to 2026; two City categories renamed; the About term, a weak point and the lens note approved; questions A to E as recommended (A: "Not placed: $0 placeholders" kept; B: $0 rows don't count in the whole-program test, in every lens).

**The order to the deploy:**
1. **Henrik browses the dashboard himself** (light testing): start his dev server with `cd web/dashboard && npx vite --port 5182 --strictPort --host 127.0.0.1`, then http://127.0.0.1:5182/dashboard/. Look at the staffing trend by domain under By functions (cbrief-043 question E: mostly dashes, by design). What he finds is fixed before the review, in a short coding brief if needed. Meanwhile, [cbrief-044](cbrief-044-deploy-text.md) makes the approved text changes: its editing is done (4be6f70), and its build comes after Henrik's look. The Workboxes hold was cleared on December 23 after 07:11. Henrik's findings so far are in [cbrief-045](cbrief-045-staffing-visible.md), done on December 23, with its wording approved. Henrik looked again on the dev server and ended with "that's all" the same day. The one change, the version and build date in the header, is [cbrief-046](cbrief-046-second-look.md). The build is done (from 3481a73, at 10:46; b0d2392 has the Reports) and its checks pass, except one small header fault recorded in cbrief-046, which waits for the next build (Henrik, 2026-12-23). Henrik clicked the two Statistics Canada links, and they work. The joint review is done (63981c7): every figure is right and nothing blocks the deploy. Its wording fixes, the header fix and a menu that Henrik noticed are [cbrief-047](cbrief-047-before-the-deploy.md), done, with the dashboard built from e9c8121 and every check passing. The minor findings waited for the deploy; they're listed below.
2. **One fresh review of cbrief-042 to cbrief-046 together.** The prompt is written (it names files only), in the planner's scratchpad as `cbrief-042-043-review-prompt.md`; if the scratchpad has been cleared, write it again from the two briefs: it asks the reviewer to clear any build, browser or full-CPU script with the planner first. It also does the checks both Reports list as pending: cbrief-042's Compare staffing rows and their download, and four Trend staffing views.
3. **The deploy: done 2026-12-23** (Henrik: "yes"), from 12c5484, with the dashboard built from e9c8121. All 18 live files match the local ones, byte for byte. Nobody has clicked through the live dashboard yet, only the same build locally. All its text is drafted in [notes/2026-12-23-deploy-text.md](../notes/2026-12-23-deploy-text.md), all approved by Henrik 2026-12-23. cbrief-044 applies it before the review in step 2, so that the review covers what goes out. Two items go out with the deploy itself: the front page's "Last updated" date and the README's status (item 9). It has: the licence notices; the credit to Alex Freeman, worded as agreed; the front page's "Last updated" date; the "What's next" text held from cbrief-037.

**Workboxes holds.** Workboxes has priority. When its planner sends a hold, Budgetpedia runs no browsers, builds or full-CPU scripts until "clear" or a granted "gap open"; checks of a few seconds are fine. Tell the Workboxes planner which session is Budgetpedia's planner, pass holds to every coder, and give exact times of any heavy run that overlapped. On December 22 a hold ran from 14:47, with two gaps (15:23–15:26, used for cbrief-043's build and click-through; 15:56, used for the rebuild, then released), and was due to last until about 21:00. Ask the Workboxes planner at the start of the day whether a hold is on.

**After the deploy:**
- [pbrief-016](pbrief-016-outside-caveats.md), which answers every point in Alex Freeman's caveats list: every point answered 2026-12-23, and its proposals approved as written; they, and the small fixes found around the deploy, are in [cbrief-048](cbrief-048-small-fixes-and-caveats.md), built, checked and deployed 2026-12-23. The list has grown from 20 to 26. **Correction (2026-12-23):** this carryforward said that reserve contributions that work like costs (his K19) aren't discussed on any of our pages. They are: every year's page has them under "Weak points", with the effect on the surplus. Only the dashboard's About text leaves them out, and the deploy text adds a line (approved 2026-12-23). The two real gaps are the World Cup ($187.1M of 2026 expenses, one-time) and City Planning's 2026 drop.
- [cbrief-049](cbrief-049-count-visits.md): visits are counted with GoatCounter. Done and deployed December 23.
- The `prepare-staff-positions` skill: done 2026-12-23 (cbrief-050).
- Activity matching, small multiples and the combined table.

**Loose ends:**
- **Alex's page** reads `codes.programs.csv`, `program-scope-changes.csv` and other files from `mappings/` and `output/` on GitHub. Keep their columns and the `approved` wording stable (the CLAUDE.md rule). `output/staffing.csv` is new.
- **Usage:** 53% of the weekly limit and 77% of the Fable limit at the first planner session's close; 56% and 83% before cbrief-042; 57% and 84% after it; 58% and 85% after cbrief-043 (about 1 point each brief). Both reset Sunday 27 December. No cap this week. Budgetpedia runs on Opus. Henrik's usage panel points at sessions active over many hours and many sessions at once: keep the planner session short, and start a fresh one when it grows long.

## Carryforward from Monday, December 21, 2026 (and that night)

For the next planner session, whose name should start with "Budgetpedia Agenda". Read this first; the carryforward from December 20 below still holds where this doesn't replace it.

**Where things stand.** Henrik asked for builds with few questions on 2026-12-21. The dashboard runs locally but isn't deployed: "go, but wait for deployment" (Henrik). Deploy only when Henrik says so. To see it, start the dev server from `web/dashboard/`: `npx vite --port 5181 --strictPort --host 127.0.0.1`, then open http://127.0.0.1:5181/dashboard/. Never use port 8080, which Workboxes uses.

- [cbrief-035](cbrief-035-dashboard-first-version.md), the first version: built, and reviewed by a fresh session on 2026-12-22. Its figures all match `output/`. Follow-up 3 and the wording wait for Henrik.
- [pbrief-010](pbrief-010-organization-lens.md), the Organization lens: approved 2026-12-21, with the Funding filter (tax- or rate-supported).
- [cbrief-036](cbrief-036-organization-lens-and-filters.md), the Organization lens, lenses and filters from mapping files, and trends by organization: built overnight on 2026-12-22, every check passing, flexibility tested on copies. **Next: a review in a fresh session.**
- [pbrief-011](pbrief-011-staffing-measures.md), staffing measures (pay and support per operating position): written 2026-12-22 as Henrik asked, queued, not run. It brings the questions on Police (no operating split, 2021 to 2026) and the TTC, and gives the five cbrief-015 lessons a home.

- [pbrief-012](pbrief-012-functions-lens.md), the "By functions" lens: written 2026-12-22, queued, not run. Henrik decided that day: the Program lens stays; the others are "by inputs", "by org units" and "by functions"; functions offers Budgetpedia groupings, the City's service list with parent levels we add, and MRM if useful.

**Decided by Henrik on 2026-12-22** ("agreed to all"): decisions 1 to 6 below, as recommended: the lens files approved; an asterisk on every program with a note; shares of the filtered total, per 100,000 people over the whole population; accept the changed meaning of `?left=inputs`; leave renamed programs as two lines in the trend "as published"; label the 2021 filler rows "2021 filler rows ($0)" rather than hide them. The coding for 6 waits until cbrief-036's review is done. cbrief-035's follow-up 3, also as recommended: hide shares under net and under transfers, and percentage changes where the base is negative or under about $1 million, each with a one-line note saying why; dollar figures and differences stay. Decision 7, the wording: approved the same day ("all agreed"), every item in `notes/2026-12-22-dashboard-wording.md` with its ⚑ suggestion. Henrik also asked for, and got, two small changes (commits 97ec1e1 and b8be8f7): clicking an outliner item selects it and opens or closes it, and the Show buttons have table and chart glyphs. cbrief-036 was reviewed the same day (713da53): figures all match. Henrik approved its three follow-ups, which replace decision 6's label (the filler rows have no rows to label). [cbrief-037](cbrief-037-dashboard-before-deploying.md) makes all the approved changes, and is ready to run. Still open: 8, when to deploy (Henrik, 2026-12-22: "not ready to deploy yet").

**Decisions waiting for Henrik,** each with its recommendation in the brief named:

1. cbrief-036: confirm the status of `mappings/lenses.csv` and `lens-levels.csv`, which restate his 2026-12-21 decisions.
2. cbrief-036: an asterisk on every program with a note, not only our own placements (Toronto Public Health gets one).
3. cbrief-036: under a filter, shares are of the filtered programs' total ("Share of all rate-supported programs"), and per 100,000 people uses the whole population.
4. cbrief-036: the address `?left=inputs` alone now shows Program on the right, not Inputs.
5. cbrief-036: in the trend "as published", a renamed program is two lines; the 2026 structure joins them. Leave it, or use 2026 names?
6. cbrief-036: the 2021 filler rows show as a unit named "0" among those not in the 2026 structure. Hide or label it?
7. cbrief-035 and cbrief-036: all the wording shown to readers, listed in their Reports, and cbrief-035's follow-up 3.
8. When to deploy the dashboard.

**After cbrief-037** (done 2026-12-22, not deployed): everything Henrik asked for afterwards is in [cbrief-038](cbrief-038-dashboard-about-save-and-layout.md): cbrief-037's questions 1 to 4, the yellow and blue compare panels, the movable divider, "per 100,000 population", an About drawer, Save the chart, Copy link, Save as PDF, the trend download and Cite, and the phone size. One fresh review then covers cbrief-037 and cbrief-038. Deploying is Henrik's call.

**cbrief-038 done** (2026-12-22, built from 6dcef81, not deployed). Henrik agreed to its questions 2 to 5: keep the tints (A #fff9e0, B #eef5fd), keep the panels' default of 480 px, keep the trend citation's form, and keep "A blank cell means" in the trend CSV. Still open: the About text (`web/dashboard/src/about.md`, which Henrik is reading), the links in a PDF saved from Safari, and a check on a real phone. A fresh review of cbrief-037 and cbrief-038 is running. Deploying is Henrik's call.

**cbrief-037 and cbrief-038 reviewed** (c64c9fd): no figure changed. Henrik agreed to every recommendation in the review (2026-12-22), and to trend charts that show the five largest items plus Other, with checkboxes to choose. All of it, with the items below, is in [cbrief-039](cbrief-039-dashboard-fix-pass.md), queued. Then a short fresh review, then the deploy when Henrik says. Still Henrik's: the rest of the About text, links in a PDF saved from Safari, and a check on a real phone.

**Sticky controls** (Henrik, 2026-12-22, while reading the About drawer): the header, the settings bar and the "Break down" row stay in view while the page scrolls, as the outliner already does. Also, the prompts of the control groups in bold: View, Measure, Dollars, Programs, Show, Select, Years, Break down, and the compare panels' own prompts. Use semibold (600), in the ink colour, not the soft grey. The checkbox's "Per 100,000 population" is an option, not a prompt, so it stays plain. Also, in the About text (Henrik, 2026-12-22: the 2021/2022 break is "bogus", so say we've fixed it): take "2021 and 2022 aren't comparable as totals" out of Weak points, and add to "Where the figures come from": "**What our statements fix.** From 2022, the City's detailed budgets show $1.0 to $1.2 billion more revenue than expenses, all of it in Toronto Water, Solid Waste Management Services and the Toronto Parking Authority. They show these programs' surpluses, but not where the money goes. We add it as money moved inside the City, so every year balances and 2021 and 2022 can be compared. One difference remains: before 2022, the City called the money Toronto Water and Solid Waste set aside for capital contributions to reserves, so in those years it sits on a different line." (Source: the 2022 explanation page, change 1 and "Money moved between the City's own accounts".) Do it in the fix pass after the review of cbrief-037 and cbrief-038, not while the review is reading the working folder, and rebuild afterwards.

**Matching names across years** (agreed, Henrik, 2026-12-22). The plan is to match every level of the City's classification across 2019–2026 except commitment items, as programs already are by code. The About text says so (relayed to cbrief-039). Labels in `working/`, counted within their program after small clean-ups (case, "&", spaces):

| Level | Per year | Distinct, 8 years | Same in all 8 |
|---|---|---|---|
| Categories | 15–17 | 22 | 10 |
| Sub-categories | 60–61 | 64 | 59 |
| Services | 149–167 | 306 | 70 (2026 coded by pbrief-012) |
| Activities | 306–337 | 709 | 96 |
| Commitment items | 653–709 | 1,243 | 180 (not planned) |

**Before the deploy** (Henrik, 2026-12-22: "I'd like the name continuity issue addressed before deploy"; scope chosen: all but activities): [pbrief-013](pbrief-013-service-codes-2019-2025.md) for services and [pbrief-014](pbrief-014-category-codes.md) for categories and sub-categories, queued, can run beside cbrief-039. Then a coding brief that makes the trends use the codes, after cbrief-039, then a review, then the deploy. **Activities** (agreed, Henrik, 2026-12-22): keep them in the outliner only where a service has two or more named activities; where a service has only "Not assigned" or a single activity, the outliner skips the level. "See the rows" and the downloads keep the activity column. This goes in the coding brief after cbrief-039, not in cbrief-039. Why: from 2021 about 62% of gross expenses are "Not assigned" (64% in 2026), and 97 of 160 services in 2026 have one activity, but the 216 named activities in services with more than one hold 29% of 2026 gross expenses, including Emergency Shelter & Related Support ($758.5M), social housing provider subsidies ($513.8M), Pre-Hospital Emergency Care ($373.9M) and road Winter Operations ($175.7M). Matching those activities across years comes after the deploy. The About text says so (relayed to cbrief-039).

**Before the deploy, too** (agreed, Henrik, 2026-12-22). For the coding brief after cbrief-039, with the codes in trends and the hidden activity level:

- **Links that keep working.** The address stores a selection as a path of labels (`web/dashboard/src/url.ts`). The City's labels don't change once a year is published, but ours do (statement lines, lens groups, display labels), and hiding the activity level changes paths. So: put a link version in the address (`v=1`); when a selection no longer exists, open the nearest level that does, and say so; after the deploy treat our labels as fixed, and translate any later rename through a small table of old names. Test what a link to a missing path does now.
- **Figures that change after they're cited.** A citation names the revision, but a link opens the latest data. Add to the About text: "Links show the latest revision. Earlier revisions stay downloadable from each year's page." (wording to confirm with Henrik)
- **Trends by program code in the By program lens** (agreed, Henrik, 2026-12-22, cbrief-039 decision 5), so that the About text's "a renamed program stays one line in the trends" and "until a level is matched, its trends show a table" are true everywhere.
- **From pbrief-013's approval** (Henrik, 2026-12-22): add the two missing moves to `mappings/program-scope-changes.csv` (Emergency Management P40 to P33, Toronto Office of Partnerships P43 to P10, both 2020; new rows only, the columns unchanged, because Alex's page reads the file), and to `notes/known-data-problems.md` the Technology Services 2026 split, the Engineering Review timing and the Housing Development grants. Write a trend note for Engineering Transit Review & Acceptance's 2026 drop (S040 keeps its code back to 2019).
- **From pbrief-014:** the 2026 rise in internal charges ($262.6M without the corporate pair, $74.1M of it in City Manager Services) wasn't traced. Trace it or list it in `notes/known-data-problems.md`.

**Licence, at the deploy** (agreed, Henrik, 2026-12-22). The site, the About text and the pages have no licence notice yet. Add, on the front page and in the About text: (1) the City's attribution statement for the Open Government Licence – Toronto, worded exactly as the City's open data portal gives it, checked at the time; (2) our own work, data and pages, under Creative Commons Attribution 4.0 (CC BY 4.0). The published spreadsheets don't change; each year's next revision carries the notice (in `scripts/product_notes.py`).

**Alex Freeman's analysis** (Bluesky, @northernnerd.bsky.social, 2026-12-22): [github.com/Freems88/budgetpedia-toronto-analysis](https://github.com/Freems88/budgetpedia-toronto-analysis), CC0, with a public page at https://freems88.github.io/budgetpedia-toronto-analysis/. It is built on our repository: every day it reads our `output/`, `data/summaries/` and the program codes and scope changes in `mappings/`, using only rows marked `approved` and years whose spreadsheet is published, and stops its build if our files change shape. It matches no names of its own, so nothing for pbrief-013 or pbrief-014. Agreed (Henrik, 2026-12-22):

1. **Credit it,** at the deploy: a short "Others working with these figures" section in the About text and on the front page, linking his page and repository. His README already credits us. Henrik told Alex on Bluesky (2026-12-22) that we will credit him as a reviewer and review all his points. The wording (agreed, Henrik, 2026-12-22): "Alex Freeman built an independent analysis on these figures, and his list of points for readers helped us review ours." Not "reviewer": he analysed our figures but hasn't checked the restatement, and our pages say no independent person has. If he later checks the figures themselves, "reviewer" becomes accurate.
2. **Keep our files stable for others:** a rule in `CLAUDE.md` (Git section), added 2026-12-22.
3. **His `registry/caveats.csv` as an outside reading:** about 20 warnings drawn from our notes. The short review after cbrief-039 compares the About text's weak points with it, as a cross-check only. Give the reviewer the file's address, not what to expect.
4. **Review all his points** (Henrik to Alex, 2026-12-22): every row of his `registry/caveats.csv`, and anything else in his repository that questions our figures, each answered: already disclosed (where), to add, or not agreed (why). A small planning brief after the deploy's review, or part of it. Henrik also told Alex that names are changing for continuity; our codes add to the published names and don't replace them, so his reading of `codes.programs.csv` keeps working. The order first proposed:

1. **Services**, 2019–2025, against the 2026 codes. The judgement calls are splits, merges and moves, some already in `program-scope-changes.csv`.
2. **Categories and sub-categories**, in one short brief. The names are easy. Some categories change meaning (salaries and benefits, inter-divisional charges, capital transfers), so those matches need a note, or a trend shows a jump that isn't real. This makes the "By inputs" trends chartable.
3. **Activities**, after services, split by group of programs over two or three briefs.

Each brief sorts its proposals into two lists: names that are the same or differ only in spelling, for approval in bulk, and the real judgement calls, for Henrik to read. A name with no partner in other years gets its own code, marked as starting or ending, and its line starts or stops in the chart. Nothing is guessed. When that happens, the About text needs a sentence saying so.

**pbrief-012 approved** (70df890), with "Common services" and a City section of its own for the corporate accounts. **pbrief-011 approved**, with every recommendation. Next for each: a coding brief once the dashboard review is done (the functions lens; the staff-table additions and the staffing measures), and a planning brief to code the 2019–2025 services.

**The combined table of all eight years stays** (Henrik, 2026-12-22): the dashboard shows the figures, but people working in their own tools need every row of every year in one file. The front page will say "Next: all eight years in one table to download, for your own analysis."

**Ideas raised, not yet briefs** (also below): where a label appears, sub-totals of picked lines, the function lens, moving services back between units in trends (each move in `program-scope-changes.csv` is a judgement), and small multiples when an area has more than 8 lines.

## Carryforward from Sunday, December 20, 2026

For the next planner session, which should have a name that starts with "Budgetpedia Agenda". Workboxes comes first, so a missed day just means Henrik is busy there. Remove this section once its items are settled or moved below. The settled items of December 19 and 20 are in this file's git history, and in the briefs.

**Where things stand.** The update of all years is done and published (2026-12-20). All eight years have the same rules, output, page and spreadsheet form, and one joint review passed them (in [cbrief-033](cbrief-033-update-pages.md)). On 2026-12-21, [cbrief-034](cbrief-034-special-levies-line-name.md) renamed the property tax line "Property tax and special levies" in all eight years, with no figure changed, and it was reviewed and published. The latest revisions are 2026 revision 4, and revision 3 of 2019 to 2025. budgetpedia.ca links to them and has the inflation-adjusted chart.

**Next: the dashboard.** Built from 2026-12-21; see the carryforward from December 21, above.

**In January: redraw the chart** when Statistics Canada publishes the 2026 price index. `scripts/export_chart.py` stops until its 2% estimate is taken out, there and in the note on inflation. The words next to the chart are in that script, and Henrik approves changes to them. The chart's figures and the reasons for them:

- The City's budget is the detailed budget adjusted so that it balances (Henrik): 2019 to 2021 balance as published. For 2022 to 2026, J01 to J03 supply what the City's files leave out but imply, which gives the published revenue total.
- The City's 2026 figure stays as published, with the note about its dip (Henrik).
- The special levies are in the normalized revenues, as property tax. The contribution to reserves that matches them is a transfer (C04), so they raise the operating surplus by their full amount: $84.6 million of $1,691.9 million in 2019, and $458.8 million of $1,249.1 million in 2026. The note says that they're included (Henrik, 2026-12-20).

**Small follow-ups from the joint review,** for the next brief that touches these files:

- `ai-scripts/check_page.py` has two gaps, which no page uses today. It follows a redirect without testing the new address, so it could request secure.toronto.ca. It also doesn't recognize that host name with a dot at the end.
- Four small wording points on the pages (follow-up 5).
- For the skill: after a total moves, list every figure on the page that is about the size of a total, and account for each one. Searching only for the old totals misses the what-ifs.
- The corrections to the pages after the review (four what-ifs and one sentence) haven't been reviewed. The pages say so.

**Tools still missing:**

- `scripts/export_summaries.py` can't read the 2021 budget book's table headings yet (cbrief-024).
- A small tool for `ai-scripts/` to render PDF pages as images without poppler, when a brief next needs page images (cbrief-029).

**Published files that must stay put.** Don't trash, move, rename or replace them. The checksums are in `data/products/revisions.csv`, and later versions get a new revision number. The Google Sheets and the .ods files are all in the public [Products folder](https://drive.google.com/drive/folders/1MWNpQPfH4vQ2Iy3GdlIYT2yiZ8SON32q).

| File | Google Sheet | Download | Henrik's post |
|---|---|---|---|
| 2026 revision 1 (shows only its date and time, 12:02) | [Sheet](https://docs.google.com/spreadsheets/d/1tBd6UUBmIOFo7Ui4v-d4vGST8gjNMdQRDwWPCZ2MXw8/edit) | [.ods](https://drive.google.com/file/d/1SnTaCukySKlpVRH-LiOSqgZquWk-E0UJ/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n4zyvxy5gs2d) |
| 2026 revision 2 | [Sheet](https://docs.google.com/spreadsheets/d/1ak16NkJ0DiHzoRMsC473ho6B73WbGRqsG4JEa__8Bwc/edit) | [.ods](https://drive.google.com/file/d/1nam-OVABku0hrzH3a5OnfaQMKTvkowvK/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n527qtzbbk2r) |
| 2025 revision 1 | [Sheet](https://docs.google.com/spreadsheets/d/10h03hHhVZl51fX--7oDlmFw1CDQVM4oSb1yda4VMpsE/edit) | [.ods](https://drive.google.com/file/d/1-A9wpiPJ6qgUHykaFf5E7W6sAiUGO8Hc/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n527nmzr7s2r) |
| 2024 revision 1 | [Sheet](https://docs.google.com/spreadsheets/d/12ldAG2qJIzG28fw22AkU39W8BslxOGWWYpXpM_3IzAk/edit) | [.ods](https://drive.google.com/file/d/1HDDDQ5-8QQubzqpj0W5CBW_BEci3BfHq/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n52mphxuxs2h) |
| 2023 revision 1 | [Sheet](https://docs.google.com/spreadsheets/d/1Qpb_km3P_IEOEDnkyQ7lgQvwIk8f6M40v7vyjbzeAAM/edit) | [.ods](https://drive.google.com/file/d/14Bwx8CGhM4Y-NZawf2QPoJw_ClEoX14N/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n52qnehnq22j) |
| 2022 revision 1 | [Sheet](https://docs.google.com/spreadsheets/d/1fejxFtVKPNUqYuPnnZbsPfTBYz0f1fLZxDFnApUB5ps/edit) | [.ods](https://drive.google.com/file/d/1zB1UXEDO_YaG6UMlXCARLYNdmamLoz8a/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n54e46d46c2g) |
| 2021 revision 1 | [Sheet](https://docs.google.com/spreadsheets/d/1um2TisKeVjcoTNUE5NEfuUIlGs54utF1qa44w78jXic/edit) | [.ods](https://drive.google.com/file/d/1uZiv-Vrt9cO7TZ0zLYHy0ynjH0y-siyp/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n54pc3g5vk2b) |
| 2020 revision 1 | [Sheet](https://docs.google.com/spreadsheets/d/1c9-mdBgI0EcMXdwZaIeiLbhXbCnIdfZHxhWnjreIZK0/edit) | [.ods](https://drive.google.com/file/d/18SLXZsFV550hvQh9eTohD_UWdrO2jMoF/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n54snp7cgc2y) |
| 2019 revision 1 | [Sheet](https://docs.google.com/spreadsheets/d/1Qn6X_vjKb1RttSkGzWPsw_rAzjb-3RfGNgBn5IDM4ek/edit) | [.ods](https://drive.google.com/file/d/1_TjkTSMbQEYlb_Nu3Of9g1tvvAMudKqw/view) | [Post](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n554f4rmjc2y) |
| 2026 revision 3 | [Sheet](https://docs.google.com/spreadsheets/d/16YoocKl-wqNavWocLzqt6kX2w5wi1aBpmBHSp038Ozg/edit) | [.ods](https://drive.google.com/file/d/1857VpA_oKk0UVANn6Au_yrmtXfu_U8Xv/view) | |
| 2025 revision 2 | [Sheet](https://docs.google.com/spreadsheets/d/12oiRBqjKt75xBuTQAz2rrDkWEqBtIlksKo2p0K3FNa8/edit) | [.ods](https://drive.google.com/file/d/1lpJ7Eqwj_x_iAICkULS36YiL0B4VXk_U/view) | |
| 2024 revision 2 | [Sheet](https://docs.google.com/spreadsheets/d/1MbT4PqhjFxq8GoWnb8Ex6tVH55eCG1aqXoacN6xPByE/edit) | [.ods](https://drive.google.com/file/d/1kzLoA1tVGvKJWSgVaM2lgmAjJ12oYedA/view) | |
| 2023 revision 2 | [Sheet](https://docs.google.com/spreadsheets/d/1Y1b5Zfqs-gsoRZSlHEdHdtcD0OJrwE4BoZkGMGwWIIs/edit) | [.ods](https://drive.google.com/file/d/1ytg9FJAAtnOHEa6z2ThhHH0ivnAb9nfi/view) | |
| 2022 revision 2 | [Sheet](https://docs.google.com/spreadsheets/d/1bRnxQAiaKT_iusvQfXcdPzvDgHOgcRSGTwzZ_cY2IPI/edit) | [.ods](https://drive.google.com/file/d/1odRp5G2fTY1RQXpqAoTjXPEs1e_oU_xw/view) | |
| 2021 revision 2 | [Sheet](https://docs.google.com/spreadsheets/d/1aC-ty3xZLehhGwOT_GsPsdSsf85sQ8ZO6ocOml1nwkk/edit) | [.ods](https://drive.google.com/file/d/15oUfpWyiDn7B13vDbDgXmfc8XaEYltjG/view) | |
| 2020 revision 2 | [Sheet](https://docs.google.com/spreadsheets/d/1kHJQXljifMN2GDPXUAL-jlHGtaqe02DmTC8qon-SXgI/edit) | [.ods](https://drive.google.com/file/d/1F_effzlX4wvKlUSAwv96OFkL-GYWs9hA/view) | |
| 2019 revision 2 | [Sheet](https://docs.google.com/spreadsheets/d/1bz4EQ5SiZhei6VoE8qwqAin1rQiG_815_FbZuQr7CL4/edit) | [.ods](https://drive.google.com/file/d/17pY29mhZwBv0WcLmnDNdxYL9-tPSVNLW/view) | |
| 2026 revision 4 | [Sheet](https://docs.google.com/spreadsheets/d/1YIa7lubQfg36DBt5-vixsyQWl-N-anQ-fCRAPEfdke8/edit) | [.ods](https://drive.google.com/file/d/1RcDQIeiQKgiYKH_o4_R-T4EW2IYKQZ48/view) | |
| 2025 revision 3 | [Sheet](https://docs.google.com/spreadsheets/d/1eBqGepcrFloYQdkfgdPuhMsVWWs80qR9tR01v3q5B1w/edit) | [.ods](https://drive.google.com/file/d/1hkODqTble6hsAEMrB_5C38AUZ4Mo3yh6/view) | |
| 2024 revision 3 | [Sheet](https://docs.google.com/spreadsheets/d/1D5BNN5udoQ6uMVz9oAsehq2hds1k2fIbuW3EDnBp9Tw/edit) | [.ods](https://drive.google.com/file/d/1czoxZkWsILBiMOE75stR7rG10EaBkDPI/view) | |
| 2023 revision 3 | [Sheet](https://docs.google.com/spreadsheets/d/1E2Gnu6-cWAlO_vFIKEokBFKldeJdi3heJWFgkAY74tc/edit) | [.ods](https://drive.google.com/file/d/1Ypd_IdTG89-icJlaOjD2eZ3735g2gTVf/view) | |
| 2022 revision 3 | [Sheet](https://docs.google.com/spreadsheets/d/1Cq38S1YF0NwD3osFO75rC6sDy-X-wZvmHN-m5JtwrCc/edit) | [.ods](https://drive.google.com/file/d/1lqbZ-xq6SY19Si6HHFGcWG7pFXnvoC6x/view) | |
| 2021 revision 3 | [Sheet](https://docs.google.com/spreadsheets/d/11oVoxGJAQLD-V-BHa8014C5qplfXGsyyatfEMM7AcEc/edit) | [.ods](https://drive.google.com/file/d/11oralqITmPV6nnh-TEULtllhkxY_bnly/view) | |
| 2020 revision 3 | [Sheet](https://docs.google.com/spreadsheets/d/1YBaRmVmataoIaWhtlu6DYJFaYFCBOh0rs-q-4vxOpBo/edit) | [.ods](https://drive.google.com/file/d/16soi6yUvHOQ4e3cC28VkCc4SJ1YT5U1a/view) | |
| 2019 revision 3 | [Sheet](https://docs.google.com/spreadsheets/d/1cEGZ8ei3k27Z18YDLvXVfdyZm-Ea1KU2xey8XT-EdgQ/edit) | [.ods](https://drive.google.com/file/d/1co3oWEBeZIqJLOFizq3O6BrVBfJiVGnJ/view) | |

This repository is public too, and [linked from Bluesky](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n4zzfubeqk2d).

**Worth remembering**

- **The City's file not balancing.** The files show the gap in every year from 2022 to 2026, and none in 2019 to 2021. The budget books confirm the cause for 2024 to 2026, and the amounts for 2023. State the gap as a fact, without judging it.
- **The budget book's total.** It includes transfers inside the City and debt principal, and it leaves out the special levies. Showing what the total looks like without the transfers and principal is the reason for this project. The spreadsheet's "From City to normalized" sheet shows each step.
- **Where the detailed budget and another City document differ,** use the detailed budget's figure. The other is evidence (Henrik, 2026-12-19).
- **Offsets.** Offset a corporate item only if it's a cost of raising that revenue, or a recovery of that expense. The City's heading doesn't decide it (Henrik, 2026-12-19).
- **Credit Budgetpedia and Henrik Bechmann by name** on everything published, and say that it's a draft prepared with an AI assistant.
- **Source files on Drive.** All 325 were there on 2026-12-20. Henrik uploads files over about 7 MB, which are too large for the planner's connection. Run `python3 ai-scripts/check_drive_sources.py` after saving a source file and at the close of the day. Henrik uploads new ones, or the planner does when Henrik asks. The explanation pages link to the City's copies. They could also link to ours, most usefully for the council agenda items.
- **Usage.** Ask before larger work, because Workboxes shares the allowance. As a guide, cbrief-018 (a whole year's output and page) took 28 minutes of working time, 43 replies and about 105,000 output tokens. A small correction like cbrief-017 took 8 minutes and 18 replies.

## Scope for now

Detailed budgets -> statements (Henrik, 2026-12-18). Each year's detailed budget goes in, and a statement that reconciles to it by category comes out. Widen it in steps later. Henrik agreed that three things wait: the full budgets of organizations such as TCHC, the note 21 reconciliation, and the view by function. The book tables are used only as a check.

## Questions for Henrik

1. **Second level of the statement: settled (Henrik, 2026-12-20).** The inputs statement needs no level below the groups that it has now. Further levels belong to the dashboard's other views; see "Views for the dashboard" below.

2. **Category names: dropped (Henrik, 2026-12-20).** The inputs statement has its own agreed groups, and every row keeps the City's labels.

3. **How good is good enough?** Henrik expects several rounds, and describes the goal as "reasonably sensible, relatable, pretty close" (2026-12-18). Claude's draft measures, not yet agreed:

   | Measure | Test |
   |---|---|
   | Exact | Every row traces to the City's file, offsets leave the surplus alone, and the balance is within $1. No tolerance. |
   | Close | Figures match the budget book where it has them, or the difference is explained. |
   | Sensible | The share of each group whose purpose we can't tell is known and published. For expenses, the largest is $616M labelled "Other Expenses", 3.9% of the total. |
   | Relatable | Someone outside the project can say what each line means, and guess which line a familiar cost belongs to. |

   Henrik's overall test (2026-12-18): someone who reads the detailed notes can confirm that the result is approximate but a fair and relatable expression of the budget, and closer to its intention than the City's layout.

   Claude's suggestions for meeting it, not yet agreed:
   - For each change, the explanation page says what the City shows, why that can mislead, what we show instead, the best objection, and how much the result moves if the reader disagrees.
   - Open the explanation page with Henrik's principle: draw a circle around the City, and count the money that crosses it. Point out that the City makes much the same changes to its own budget for its financial statements (2025 financial report, PDF p. 10), and removes internal transactions from them (p. 44). Leave any judgement to the reader.
   - Before publishing, ask someone outside the project to read the page and say whether they find the result fair.

   **Stopping rule, agreed (Henrik, 2026-12-20):** settle or disclose anything that could move a main line or the surplus by 1% or more. Note smaller items and move on. Stop when a review finds nothing above that.
   - It's in the skill (step 6) and in the rules in [README.md](README.md).
   - Always fix wrong labels, quotes and row counts, whatever their size (agreed, Henrik, 2026-12-20).

4. **Terms.** To be settled before the combined table of all years (Henrik, 2026-12-20). Henrik wants these agreed soon, and has agreed "detailed budget" and "operating surplus" (2026-12-18). The rest of Claude's draft is in [the terminology note](../notes/2026-12-18-terminology-draft.md). Henrik also wants the statement to reconcile to the City's detailed budget by category, and that budget treated as the authority for the City's view. It does for 2026, in all 15 categories. The table is published as `output/2026.by-category.csv` (cbrief-005).

5. **Where the circle around the City goes: Toronto Community Housing (TCHC).** Henrik raised it (2026-12-18), recalling that the spreadsheets show only the City's grant. The files support that, in $ millions:
   - TCHC's full 2026 budget is 672.1: 329.9 from its own revenues and 342.2 from the City (book PDF p. 151).
   - No row in any year's detailed budget names TCHC. The City's money is probably in the Housing Secretariat's row 5155 (509.6, `Subsidies-Nonprofits`), which would also cover other housing providers.
   - The audited statements consolidate TCHC in full, as Henrik expected, along with Toronto Seniors Housing (2025 financial report, PDF p. 44). Seniors Housing's 2026 budget is 145.2 (book PDF p. 153), and it isn't named in the rows either.
   - Including TCHC in full would replace the grant with its actual costs. Revenues and expenses would each rise by about 329.9 (1.9% of revenues). The surplus would stay about the same.

   For now, TCHC stays a grant. This follows from the scope above. The circle goes around the programs in the detailed budget, so the statement still reconciles to it. The explanation page says so and gives its full budget. A wider circle that matches the audited statements can come with the note 21 reconciliation; see Ideas.

## Where this is heading

Henrik's "top of the mountain" (2026-12-18): a public analytical dashboard for diagnosis (drilling down), comparisons and timelines. Henrik isn't sure we'll get there, but it's something to aspire to, and it might inspire the City to provide the service itself. Henrik's very rough prototype from years ago is on [Data Studio](https://datastudio.google.com/u/0/reporting/9ab99198-d006-4ee3-b56a-352c3d9905cd/page/p_mtiztjgsoc). Nobody has looked at it for this project yet.

**The order** (Henrik, 2026-12-19):

1. Yearly statements back to 2019. Done, 2026-12-20.
   - Then one update of every year to the latest form. Done, 2026-12-20.
2. A combined table of all the years, in nominal dollars.
3. The same table adjusted for inflation, in 2026 dollars. The base year moves forward every year.
4. A chart of table 3.
5. Measures: a combined table per 100,000 population.
6. Average direct cost per staff position.
7. Then consider the dashboard: drilling down, comparisons and trend lines that the user chooses, each shown as graphs and numbers. On 2026-12-21, Henrik asked to go to the dashboard next, starting with a design conversation (see the carryforward). Whether steps 2 to 6 still come first is part of that conversation.

After that, something similar for the audited statements. The `statement_base` column is there to keep the two apart.

**The update of all years:** done and published, 2026-12-20 ([pbrief-009](pbrief-009-plan-update-all-years.md), and cbrief-030 to cbrief-033). The combined table is built from it.

**A general version of the skill, to share** (agreed, Henrik, 2026-12-20). After the update of all years, plan a version of `prepare-budget-year` that other people can use, such as for another city's budget.

- Separate the method from the Toronto details, and change "Henrik approves" to the person responsible.
- It can't run alone now. It relies on this project's scripts, mappings and files.
- If possible, try it on another city's budget before sharing it.
- Say what testing it has had: Toronto only, reviewed by separate Claude sessions, not by another person.
- The present version can be shared now by its link. It's already public on GitHub, under CC BY 4.0. A search found no email addresses, passwords, keys or local paths in it (checked 2026-12-20).

**Trend analysis and the web site** (Henrik, 2026-12-20). Once the combined table is done, do some trend analysis before the dashboard. The dashboard will be a second tab on budgetpedia.ca, beside the present front page (Henrik, 2026-12-21). It's hosted on Firebase, and Henrik prefers React, though that's open for discussion.

- Trend charts (agreed, Henrik, 2026-12-20; to be revisited for the dashboard): use Altair, a Python chart package. It saves each chart as a Vega-Lite file, which a React page can also show. It's in `requirements.txt` since 2026-12-20, for the front page's chart. A trial install on 2026-12-20 found no conflict with the project's Python.
- Dashboard (Claude's suggestion, not agreed yet): React and TypeScript, as a static site on Firebase Hosting. The scripts write small summary files for it, so it needs no database to start. Choose its chart package after the trend analysis shows which charts are useful.
- The old site is retired (2026-12-20). Henrik deleted its DigitalOcean server, and the `tabs`, `pubs`, `prototype`, `org` and `db` addresses that pointed to it. The server no longer answers (checked 2026-12-20). A full copy, the snapshot `budgetpedia-ca-final-2026-12-20` (15.25 GB, $0.76 a month), is in Henrik's DigitalOcean account and can be turned back into a server. It should include the old databases, which nobody looked at. `org` was a 2017 blog that Henrik doesn't need. `tabs` was almost certainly an earlier name for `pubs`: the archived `pubs` README is titled "wwwtabs", and its home page is the same size as the one `tabs` served (2,530 bytes). An older snapshot from 2017 ($0.42 a month) is there too. The public files of the main site and `pubs` match Henrik's archived copy, and GitHub (`rafic20/budgetpedia-html`) has the latest `prototype`, except that its 11 PHP pages couldn't be compared.
- The new site (Henrik, 2026-12-20): start completely fresh. Claude created an empty Firebase project, `budgetpedia-ca`, on Henrik's account that day. The old Firebase project isn't on that account. The newer prototype is saved beside the old one in Henrik's archive folder. `pubs` and `prototype` won't move to the new site: Henrik wants a clean Toronto dashboard for now, and may review that later. **The first page is live** at [budgetpedia-ca.web.app](https://budgetpedia-ca.web.app) (approved, Henrik, 2026-12-20), and its files are in `web/`. **[budgetpedia.ca](https://budgetpedia.ca) now shows it,** with a secure certificate (checked 2026-12-20). `www.budgetpedia.ca` was added in Firebase and at easyDNS on 2026-12-20, and its secure address redirects to `budgetpedia.ca` (checked 2026-12-20).
- Phones (Henrik, 2026-12-20): for a simple start, the dashboard is a one-page app with a small desktop-size area that phone users scroll around on. The first page doesn't need this, because it fits a phone as it is.

**A page for outside reviews and commentary** (idea, Henrik, 2026-12-20, not decided). Outside interest is welcome. On 2026-12-20 Henrik found an independent analysis built on our published spreadsheets (freems88.github.io/budgetpedia-toronto-analysis). It credits Budgetpedia under CC BY 4.0 and reads our `output/` files. Claude's suggestions for later: a page on budgetpedia.ca that links to outside reviews and analyses, says how to send a correction, and lists the corrections that came from outside, with the revision that made each one. Until then, note any change to the layout of the files in `output/` in the pages' change lists, because outside pages read them.

**Dashboard design** (agreed, Henrik, 2026-12-21, unless marked). Where it differs from the core thoughts and notes below, follow this.

- **Main rule:** the left side drives the right, and the right never changes the left.
- **Tabs** on budgetpedia.ca: "Overview" is the present front page, which stays as it is. "Dashboard" is the new part.
- **Left, selection:** an outliner with a lens (inputs, structure or outputs). Changing this lens starts over.
- **Right, analysis:** its own lens, for how the selection is broken down. Clicking a row drills deeper within that lens. Changing the left selection keeps the right lens. It also keeps the drill depth as far as it exists, and otherwise steps back to the nearest level that does. Test that last part with the prototype.
- **Lenses on offer:** only those that split the selection into more than one row. The others are greyed out, with the reason. Cost per staff and trends have their own checks: whether positions exist, and whether names match.
- **Panels:** one for diagnostics or a trend. Two side by side for comparisons (by year or by category) or for two trends, with a third below them, across both, for the measurements.
- **Comparison measurements:** dollars, difference, % change, share of the City's total, per 100,000 population, and pay and support per position where staff counts exist. Suggested by Claude, not confirmed: changing the year changes both sides, unless the user separates them.
- **Parameters:** year; nominal or inflation-adjusted; table or chart; KPIs; expenses, revenues or net cost.
- **Cost per staff:** two figures, pay (salaries and benefits, after recoveries from capital) and support (the other direct service costs), each divided by operating positions. Only for whole programs, because the City gives positions by program. Put the capital recoveries on the same basis in every year before showing a trend.
- **For legibility:** a trail and a plain title on every panel, and notes beside the figures (estimates, trend breaks, years that aren't comparable). Internal charges need their own line inside a program.
- **Movable dividers** (Henrik) between the outliner and the analysis, and between panels, within limits. Suggested by Claude, not confirmed: minimum widths so tables stay legible, a double-click resets a divider, the two comparison panels start equal, and the browser remembers each user's layout, but shared links don't carry it.
- **Links and Back:** each step changes the page's address, so the browser's Back button, bookmarks and shareable links all work. Also export.
- **Generation:** dynamic, in the browser. All eight years down to activity and expense group are about 175 KB compressed. The commitment items add about 1.5 MB, and can load when needed.
- **Structure groups:** the sections in the City's 2026 budget book (PDF p. 264), applied back to earlier years as a rough cut and labelled that way. Agencies are split at $200 million in 2026: Police, TTC, Wheel-Trans, Public Health and the Library are large. The table of programs and groups still needs Henrik's approval, above all for programs that no longer exist in 2026.
- **Outputs groups:** start from Henrik's [2023 City of Toronto Budget Catalog](https://docs.google.com/document/d/1Xe-t6p-78DcXo2p6zvlz9W1Dwmo7_ksakkqNSugSATY/edit), and use its names ("Emergency services", "Governance"). Assign services, not whole programs. Use its groups only, and our normalized figures.
- **Display names:** clean up the City's labels where needed. In 2026, Toronto Public Health's services start with a stray "z".

- **Charts:** line, stacked area, column and stacked column (Henrik). No pie charts (Henrik, on the advice of data visualization professionals). Also (Claude's suggestions, agreed by Henrik, 2026-12-21): sorted horizontal bars for rankings (long names fit), waterfall for "What changed?", slope charts, indexed lines, small multiples, treemaps, sparklines in tables. Negative amounts (offsets, internal charges, capital recoveries) don't stack legibly: show them apart, or switch to plain bars.
- **Charts are simple displays** (agreed, Henrik, 2026-12-21: "a basic analytical tool, not forensics"). The dashboard does the arithmetic and keeps the user's choices; a chart gets finished figures, draws them and reports clicks. Each chart is described in the dashboard's own terms (type, data, title, source line), and one small layer translates that for the library, so changing libraries later, or adding a second one, touches only that layer.
- **Chart library** (agreed, Henrik, 2026-12-21): Vega-Lite, because the front page already uses it. Try Apache ECharts only if Vega-Lite becomes frustrating. Amounts can be shown on or inside bars and segments, with reference lines and notes, as layers. Vega-Lite doesn't hide labels on segments too small for them, so the translating layer sets a rule for that, and text colours that stay readable. Performance isn't the issue at these sizes; download size on phones is.
- **Sankey charts: not in the dashboard** (agreed, Henrik, 2026-12-21). Money isn't earmarked, so a flow from revenues to a program's expenses would be false. A later idea: one for the whole City, from revenues into one pot, then out to expenses and transfers, perhaps on the Overview tab.
- **More user capabilities** (agreed, Henrik, 2026-12-21):
  - **Search** by name, opening the outliner at each match.
  - **The rows behind a figure:** the City's rows that make up any number, with their labels and source row numbers.
  - **"What changed?":** all rows of a selection with the change from the year before, sortable.
  - **Cite this view:** a citation with the view's title, the date and the revision of our data.
  - **Charts as images,** with the title, filters and source line inside the image.
  - **Example views** on the opening screen, such as "Who outsources the most?", to make the functions discoverable.
  - **Links to the City's documents** (Henrik): the program's budget note for the year, and the budget book, at the City's own addresses. We don't have every note, so this needs a table of program, year and address. Also links to our restated page and detailed budget spreadsheet for the year.
  - **Glossary popups** (Henrik): click or tap a marked term, rather than hover, which phones and keyboards can't do.
  - **A notice on loading** (Henrik) when the figures have been revised, with a link to the list of changes. It also covers old links.
  - **The statement base** (Henrik) in the notice, "City of Toronto budgets". Later, a selector for budgets or audited statements. These are separate datasets, never mapped onto each other line by line: the mapping is highly problematic (Henrik), and the audited statements count a larger group of organizations.
  - **Report a problem** from any view, tied to the page for outside reviews.
  - **Accessibility:** keyboard use, screen readers, colours that colour-blind readers can tell apart.

What goes in which version (agreed, Henrik, 2026-12-21):

1. **First:** diagnostics and comparisons within a single year, with the inputs and structure lenses, table or chart, per 100,000 population, notes, links and export; search, the rows behind a figure, "What changed?", citations, charts as images, example views, links to the City's documents, glossary popups, and the notices on loading. Order: the core first, then what makes figures citable, a high priority for Henrik (the rows behind a figure, citations, charts as images, links to the City's documents), then the rest. The rest can slip to a later version if the work gets bogged down or workboxes needs Henrik (Henrik, 2026-12-21). Trends for the whole City by type of revenue and expense, with the inflation adjustment.
2. **Next:** trends and comparisons across years for programs, once names are matched; pay and support per position.
3. **Then:** the outputs lens, once Claude has proposed a group for each 2026 service and Henrik has corrected the table.

**Henrik's core thoughts on the dashboard** (2026-12-21, "not thought through", for the design conversation). Nothing here is decided, except the points marked "Henrik's choice".

- **Layout:** a column with an outliner, where the user picks a line, and a display area beside it. Picking a line automatically lists the items just below it for inclusion in the display. This should allow a ragged hierarchy (some branches deeper than others).
- **Analytics:** drilldown (diagnostics), including access to the commitment items; comparisons, in two areas side by side; trends.
- **Shape:** inputs, structure or outputs.
- **Dollars:** inflation-adjusted or nominal.
- **KPIs:** by 100,000 population, direct delivery costs per staff, and probably more.
- **The key:** it must be legible for the reasonably knowledgeable user, and the functions should be discoverable.
- **Names across years:** a challenge, but active comparisons could be limited to the higher levels, where the challenge is limited. Commitment items could just be listed, without a chart for each, so that only the aggregate categories need resolving. Henrik has done this before, with a dictionary, and doesn't expect it to be too hard. The dictionary is a list of the names in each year, then a list of the common name for each.
- **Codes for names** (Henrik, "just a thought"): one approach to comparisons across years is to assign formal codes to every entry in the classification columns, in all years, with a common lookup for the names. To derive the common names, list all the classification names from all years, and give them shared codes, based on comparisons and research.
- **Display:** an option to see numbers or charts, and an option to export the related numbers.
- **Comparisons, side by side:** the user puts the focus on the left side and picks an item from the outliner, then puts the focus on the right side and picks an item for that. The choice on the left would presumably limit what's allowed on the right. The parameters would presumably be common to both sides.
- **Trends (Henrik's choice, for now):** where a program was reorganized, the trend line breaks.
- **Cost per staff (Henrik's choice):** divide by operating positions only.
- **Estimates:** staff measures may need some estimation, the TTC above all, which has been troublesome before. Henrik expects that a basis can be found.
- **Accuracy:** this is analytics, so accuracy has to be meaningful, not precise.
- **Purpose:** a prototype for the City, to encourage it to make a dashboard itself, as it should.
- **Priority:** the product needs to ship quickly.

Claude's notes for that conversation (2026-12-21; counts are from `working/`):

- In 2026, the structure has 60 programs, 161 services and 314 activities. 22 programs have only one service, and 98 services have only one activity. The outliner could skip a level that has a single item, which makes the hierarchy ragged.
- An activity has a median of 41 rows in 2026, and at most 691. That suits a plain list.
- Listing the commitment items without matching them saves the most work: there are 1,245 different labels over the eight years, and only 180 appear in all of them.
- In the structure view, the highest level is the program, and that's where names change (32 of 88 appear in all eight years). So that view needs the program dictionary first. The inputs view needs none.
- The dictionary is a mapping: each entry needs a reason and Henrik's approval, with renames kept apart from reorganizations.
- Staff positions by program are in `data/summaries/`. The City doesn't give operating positions for 4 to 13 programs a year. Most are small offices, but they include the Police Service from 2021 to 2026 (over 7,000 positions) and the conventional TTC in 2022. Suggested: use the total with a note for the Police Service, which had no capital positions when the City last gave the split (2020), and estimate the TTC in 2022, because its total includes capital positions. A possible basis is the operating share in the years beside it: 84.5% in 2021 and 82.7% in 2023, both with Wheel-Trans included. Label it as an estimate. 2023 has staff's recommended figures, not Council's.
- The dictionary can carry the breaks by itself: names with the same common name join into one line, and a reorganized program gets a new common name, so its line stops and another starts.
- On codes: this is a good form for the dictionary. One table in `mappings/`, with a row for each year, column and label, its code, the kind of match (same, rename, reorganized), the reason and the source; and one lookup from code to common name. The City's labels stay untouched, and a common name can be improved later without changing a code.
   - Size over the eight years, by different labels: programs, services and activities together have about 680; categories 22; sub-categories 64, of which 59 appear in every year; commitment items 1,245, which can wait, because they're only listed.
   - A code needs the parent too: 10 service names and 13 activity names appear under more than one parent in the same year, such as Facilities Management and Winter Operations.
   - The same name in two years doesn't prove the same scope. Check the dollar jumps between years before giving two entries one code.
- Suggested limit for the right side: the same shape, and the same kind of figure (revenues with revenues, expenses with expenses). Both sides use the same scale.
- Suggested for exports: the parameters chosen, the City's own labels, and the source file and row numbers, so that a figure can be traced and cited.
- Suggested first version: the inputs shape, with the outliner, trends, side by side, numbers or charts, inflation, per 100,000 population, and export. None of these needs the dictionary. Structure, commitment items and cost per staff come next, then outputs. **To settle first with Henrik:** is that enough to ship, or is structure needed from the start?
- Open: if the parameters are common to both sides, the year is too, so two years of the same line can't be set side by side. Is the trend view enough for that?

**Views for the dashboard** (Henrik, 2026-12-20). The inputs statement stays as it is. Two other versions come with the dashboard, and need two or more levels:

- **Structure:** follows the City's spreadsheets, from program to service to activity.
- **Outputs:** follows Henrik's own taxonomy of basic services, support services, administration services and corporate accounts. The groups under each are in [the 2021 model](../notes/2026-12-18-integrated-budget-model.md).

Agreed (Henrik, 2026-12-20):
- Internal charges cancel for the whole City, but not inside one program or function. These views need a line for them.
- Most tax revenue is in the corporate accounts, so a program has a net cost paid from general revenue, not a surplus.
- Both views should use the same classified rows as the inputs statement, so that all three have the same totals.

To explore once the yearly normalized statements are done (Henrik, 2026-12-20): assigning services, not whole programs, to the outputs taxonomy. A first look at the files:
- 2026 has 161 services in 60 programs. 23 programs have only one, so the choice makes no difference for them.
- Some services clearly differ from their program, such as Ferry Management in Fleet Services, City Beautification in Solid Waste, and Urban Forestry in Environment, Climate and Forestry.
- 108 of the 218 service names appear in all eight years, against 32 of the 88 program names. Services may be easier to follow when programs are reorganized. The same name doesn't prove the same scope.
- The first step (agreed, Henrik, 2026-12-20): Claude proposes a domain and group for each 2026 service, starting from Henrik's 2021 assignments, and Henrik corrects the table.

**What each step needs** (Claude's notes, 2026-12-19):

- **Steps 2 to 5 work for the whole City without matching program names.** Step 6 by program, and most of step 7, need the names matched across years. Only 32 of the 88 names appear in all eight years.
- **Step 2 needs notes where years aren't comparable,** such as between 2021 and 2022.
- **Steps 3 and 5 need the 2026 price index and population,** which should come out in January 2027.

## Ideas, not ready for a brief

- **Where a label appears** (Henrik, 2026-12-21). A search box that lists every place a label is used: in each tree, under each parent, in each year. Henrik's earlier prototype found it handy for commitment items. In 2026, 438 of 657 commitment items are in more than one program, and 14 are split between statement lines by our rules. In the City's own categories they nest almost strictly (one exception, in 2019). The trees now go down to the commitment items, so for one year, selecting an item and breaking down by Program already shows where it is.
- **Sub-totals of picked lines** (Henrik, 2026-12-21, for later). In the trend chart, more than one line can be picked by clicking it or its name in the legend. The picked lines could also show their sum, as one more line or in the tooltip, so a reader can follow, say, provincial and federal support together.
- **Moving services back between units in trends** (out of scope in cbrief-036). Each move in `mappings/program-scope-changes.csv` is a judgement.
- **Small multiples** for an area with more than 8 lines, which the trend now shows as a table (cbrief-036).
- **A view by function (outputs).** Mobility, utilities, health and so on, as a second way to see the same totals. Internal services is a group of its own, under Administration services as in the 2021 model: "small, but functionally unique" (Henrik, 2026-12-21). Some of its units are small, but together they are large: roughly $0.85 to $1.1 billion of approved gross expenses in 2026, about 5 to 6% of the total, depending on whether City Manager Services counts. Much of that is charged on to other programs, so it is partly counted twice in the City's gross total. The function lens should show that. It isn't the same as the Organization lens's Corporate Services area, which also runs public services such as 311 and Environment and Climate. May the row assignments in Henrik's 2021 spreadsheet be the starting point? They are later than the original Budgetpedia site and Henrik's own, but would need approval for 2026.
- **Other years against their budget books.** 2023 to 2026 are reconciled; 2019 to 2022 aren't. The 2026 summary tables are in `data/summaries/`; the other years' aren't extracted yet. `scripts/export_summaries.py` stops on 2025, because some printed totals don't match the lines that it reads, mostly the corporate accounts' expenditures. Find out whether the book or the script is at fault. Henrik may be able to find the City's original spreadsheets for them.
- **Reconcile to the City's own converted budget.** Henrik pointed out that a note in the financial statements turns the approved budgets into a budget comparable with the actuals (2026-12-18, for another day). It is note 21 in the 2025 report (PDF p. 73; also pp. 10 to 12). It starts from the operating (17,034), capital (6,149) and non-levy (2,240) budgets and the consolidated entities (4,075), in $ millions, then adjusts expenses down by 11,319 to 18,179. Henrik's reading is that much of the capital budget ends up in operating. The note doesn't show how much: its capital adjustment (3,163) combines capitalized spending and amortization. Two figures already help:
  - **Debt interest estimate.** The note removes 552 of debt principal for 2025 (p. 12). That is 57% of the 2025 workbook's debt charges (968.5), which leaves 43% for interest. It is now the 2025 estimate. Our 2026 estimate is 42%, from the previous year's schedule, until the 2026 report is out.
  - **The 2025 gap.** Operating plus non-levy is 19,274 for both revenues and expenses. The 2025 workbook has the same revenues (19,273.6) but expenses of only 18,131.3. The 2025 budget book confirms the difference, 1,142.2 (PDF p. 103).
- **One line of inquiry, for later** (Henrik, 2026-12-21): how the City's capital budgets carry over into the audited statements, and what that does to the surplus. It joins three items here: the City's converted budget (note 21 in 2025), the statements based on audited accounts, and a normalized capital budget. Trace the note through all eight financial reports in `data/financial reports/`. Henrik's motivating question: the audited statements show a surplus of about $6.7 billion during the pandemic, while the budgets planned operating surpluses of $1.8 to $2.1 billion a year in 2020 to 2023, counting on COVID-19 support not yet promised. The two measure differently (accrual, a larger group of organizations, capital money counted as revenue), so part of the gap may come from that. Henrik doubts that explains much: the amount is too big and unusual, and audited surpluses used to be in the low hundreds of millions, though some accounting rules have changed. Test: compare the audited surpluses before and during the pandemic, and note each rule change.
- **Statements based on the audited accounts** (Henrik, 2026-12-19, reported by the cbrief-005 session). Henrik expects a later skill to start from the audited statements instead of the budgets. Every line of `output/2026.statement.csv` now has a `statement_base` column, "City of Toronto budgets", so the two can't be confused. Related to the note 21 item above.
- **Comparisons across years, after the baseline** (Henrik, 2026-12-18). Adjust for inflation with Statistics Canada figures for Toronto, and show amounts per 100,000 population. Both need updating every year. Keep the nominal figures beside the adjusted ones. The Statistics Canada figures are saved (2026-12-19) in `data/summaries/toronto.price-index.csv` and `toronto.population.csv`.
  - **Population is for the City itself,** every July 1 from 2001 to 2025. Earlier years, from 1976, come from two archived tables for the same area. The tables don't join exactly: the newer one is 5% higher in 1986 and 0.3% lower in 2001. The 2022 to 2025 figures can still be revised.
  - **Prices are for the Toronto metropolitan area,** because Statistics Canada publishes no price index for the City alone. Say so wherever it's used.
  - **The base year is 2026** (Henrik, 2026-12-19). **Still to settle:** what to use until the 2026 figures are out. The 2026 population and yearly price index should come out in January 2027. The price index measures household costs, not the City's own costs, so the pages should say that too.
- **Staffing measures for direct service costs** (Henrik, 2026-12-18). Now planned in [pbrief-011](pbrief-011-staffing-measures.md), queued 2026-12-22. Source: Henrik's article, [A general performance metric for tracking City of Toronto staff operations](https://medium.com/@henrikbechmann/a-general-performance-metric-for-tracking-city-of-toronto-staff-operations-734f54922fb5), November 2021, read 2026-12-19 from the PDF in `data/articles/`. The council agenda items in `data/budget agendas/` give full-time equivalent staff, which could support measures such as direct service cost per position. [cbrief-013](cbrief-013-staff-positions.md) puts them in tables, finished 2026-12-19. Compare yearly totals, not the operating or capital columns, because the number of programs with a split changes every year. Next: match the 58 program rows whose names differ in their words from the detailed budget's, which needs Henrik's approval, and decide whether a measure counts capital positions. The City puts their cost in the operating budget and recovers it from capital projects (2023 budget book, PDF p. 150).
  - **The article's metric** is the support weighting: the direct costs that support staff, divided by the salaries and benefits of those staff. It was 27.87% for the whole City in 2021. It leaves out outsourced services, grants, financing, internal charges and corporate accounts. It needs dollars only. The article's table also shows positions, and salaries and benefits per position, which do need the name matches.
  - **Trial, 2026-12-19, on those choices, not published.** Direct service costs other than salaries and benefits, divided by salaries and benefits: 16.9% in 2024, 16.4% in 2025, 14.5% in 2026. With corporate accounts: 17.3%, 16.6%, 15.1%. These aren't comparable with 27.87%, because the article counts minor contracted services as support. Fleet Services went from 160% to 97% in 2026, when its positions went from 211 to 410.2.
  - **One assumption:** 2026 takes the recoveries off salaries (`Contra-Cap-S&B`, −$327.1M). 2024 and 2025 have them in a category of their own (−$250.2M and −$308.6M), which doesn't say what cost they recover. The trial takes them off salaries too. Most programs' amounts are close to their 2026 ones, which supports this.
  - **Decided (Henrik, 2026-12-19):**
    - No contracted services count as support.
    - Salaries are taken after recoveries from capital.
    - The refined products leave out the corporate accounts, unless the point is to compare budget totals.
- **A normalized capital budget** (Henrik, 2026-12-18, lower priority). The operating budget comes first. What "normalized" means for capital is still to be worked out. Starting points: we have no detailed capital files yet, only what the budget books and council agenda items say. The operating statement already shows the link between the two, $1,120.9M going to capital in 2026. That money should be counted once if the two are ever shown together.
