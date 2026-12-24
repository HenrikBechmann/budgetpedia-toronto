# Agenda

What the daily planner session works from: open questions, what comes next, and ideas that aren't ready for a brief. Remove an item once it's settled and recorded in a brief, a mapping or the skill. Older versions, with the settled items in full, are in this file's git history.

Last updated: 2026-12-24

## Carryforward from Wednesday, December 23, 2026

For the next planner session. Name it starting with "Budgetpedia Agenda". Read this first. The carryforwards of December 20 to 22 were trimmed on December 24: what was still open is in "Still open from earlier days", below. The full text is in this file's git history (c7b7cc0).

**Where things stand.** The dashboard is public at https://budgetpedia.ca/dashboard/ and was last deployed on December 24 at about 12:39, from b0585ae (version 1.2.1). cbrief-044 to cbrief-054 are done, and their sessions may be archived. A fresh session reviewed cbrief-048 and cbrief-049: both pass. The front page says "December 24, 2026 (2)": change it on every deploy.

**Done and deployed December 23:** [cbrief-051](cbrief-051-counts-from-approved-notes.md) (13 staff counts from the approved budget notes) and [cbrief-052](cbrief-052-review-fixes.md) (the visits notice, and four small fixes). The planner recomputed the staff figures: only Parks, Forestry and Recreation 2020 changes, and our estimated share is 26.0% in 2020 and 40.0% in 2021 (the Brief's 45% was the planner's error). A fresh session reviewed both on December 23 (ee87273): both pass.

**December 24: [cbrief-053](cbrief-053-phone-view.md)** (the dashboard on a phone, and the two small fixes approved on December 23) is live as version 1.2.0. A fresh session reviewed it (c28c673): it passes, with five small layout faults on phones.

**[cbrief-054](cbrief-054-phone-faults.md) is live** (deployed December 24 at about 12:39, built from b0585ae, version 1.2.1), with the front page's new wording: the five faults on phones, and "click a bar" above a chart. Henrik tried it on a phone: good. A fresh session reviewed it (b85a0e0): passes. The planner checked after the deploy: every live file equals the build, and both pages open. The review's two small findings on narrow phones are in cbrief-055 (Henrik, 2026-12-24). **cbrief-055 can start.**

**Henrik tried 1.2.1 on a phone** (2026-12-24): two points, neither new in 1.2.1, and "everything else is good". The two are in [cbrief-057](cbrief-057-phone-popup-and-links.md): the popup that covers a trend chart, and links that replace the dashboard in the same tab.

Henrik approved both fixes (2026-12-24). cbrief-055 also mends the amounts cut off at the right edge of existing charts on narrow phones (Henrik approved, 2026-12-24).

**The table of all eight years is done** ([cbrief-056](cbrief-056-all-years-one-table.md), 89d7dde). The planner checked the committed zip with its own script: every row and label equals the yearly files, every statement line matches, and the six worked answers in the guide are right.
- **The broken link** in the zip's guide is fixed (eb4b095). The planner compared the two zips: only that link changed.
- **Reviewed 2026-12-24** (eccb9a6): it passes, and every figure is right. The review session then fixed its six findings, with Henrik's approval (9270478), and the zip now has a list of the 13 services that moved between programs. The planner checked: the table is unchanged, the list equals the mapping, and the guide's new figures are right.
- **One of the 13 isn't a move:** "Facilities Management", 2026, to Environment, Climate and Forestry is one row of $0.04 with its own code (S043). cbrief-055 takes it out of `mappings/program-scope-changes.csv`, the guide and the dashboard (Henrik approved, 2026-12-24).
- **For cbrief-055:** its three notes make the guide's "23 notes" 26, and the zip must be rebuilt. A push with a new zip needs `git -c http.postBuffer=20000000 push`.
- **Front page:** the approved wording for the table and for Alex's page is live. Henrik approved both, and the dashboard's paragraph below the chart (2026-12-24).
- **The dashboard's About** has the front page's wording about Alex's page, and says that Compare shows any two selections (Henrik approved both, 2026-12-24). Both are live.

**Problem reports** go to GitHub issues or Henrik's Bluesky profile, as the guide says (Henrik agreed, 2026-12-24).

**The front page's "What's next" is gone** (Henrik, 2026-12-24: the dashboard already exists). Its sentence is now below the chart, and says that any two selections can be compared, not only two years (Henrik). Live.

Henrik confirmed pbrief-017's design in its own session (2026-12-24), so cbrief-055 can start. The wording of the three notes in [cbrief-055](cbrief-055-all-the-money-measures.md) is approved (Henrik, 2026-12-24: "ok").

**Two approvals for cbrief-055, which is running** (Henrik, 2026-12-24: "yes, approve the mapping file and the 2022 wording"). Its check 4 compared the remainder with the budget books for all 468 program-years.
- **A new mapping file, `mappings/program-book-net.csv`:** one row for each program code and range of years where the remainder matches the book, or differs only by the Toronto Community Housing subsidy. Each row has the book's label, the result, a note and the source, and no amounts. The script makes the rows and tests every one against the budget books. A program-year without a row gets no claim on the dashboard.
- **Words for 2022, for both the Housing Secretariat and Shelter,** in place of the subsidy sentence: "We work it out. In 2022 this program alone doesn't match the City's budget book. The Housing Secretariat and Shelter together do, once the subsidy to Toronto Community Housing, which the book lists on a line of its own, is added." The subsidy sentence stays for Shelter in 2019 to 2021 and the Housing Secretariat in 2023.
- **Also approved** (Henrik, 2026-12-24: "yes, both approved"): two sentences in `CLAUDE.md` about `program-book-net.csv` and the `measures` column of `trend-notes.csv` (done), and a new reason for S043 in `mappings/service-functions.budgetpedia.csv`: "The service of the same name under P12 (S028) is in this group in the 2021 model. This is a single row of $0.04 under P19 in 2026, not a move." Its source cites `working/2026.operating-budget.csv` in place of `mappings/program-scope-changes.csv`. The cbrief-055 session makes that change.
- **An idea for later:** copy each year's table of net expenditures into `data/summaries/`, as 2026's is, and have the export compare with it.

**The changelog is approved and committed** (11923b7). Henrik suggested a `CHANGELOG.md`, asked for a draft ("yes, draft the changelog"), and approved it at about 16:55 on 2026-12-24: "yes, all approved". The question was: "Do you approve the changelog, the two README links and the new CLAUDE.md rule, to be committed now and pushed to the public GitHub repository together with cbrief-055's work?"
- **The planner writes it.** cbrief-055's files and columns are in. Dashboard 1.3.0 is still to add, once it's deployed.

**cbrief-055 is done and pushed** (e803133, version 1.3.0, built from e641563), not deployed. The planner checked: no row or amount in the zip changed, the three notes, the 12 moves and S043 are as approved, and checks 1 to 6 pass when run again. It read the last change, e641563, and it's as Henrik approved it. It didn't check the pages in a browser.
- **The review is running** in a fresh session, on e641563 (started at about 17:20 on December 24). Workboxes allows its browser runs until 18:15.
- **Don't deploy from `web/` until Henrik decides.** `web/public/dashboard/` holds 1.3.0.
- **Four of its six decisions are settled** (Henrik, 2026-12-24). Henrik asked for "a simple filter", with the difference between the groups "relegated to notes", and then said "ok" to this:
  - The sentence under the Programs filter leaves the main view. One sentence replaces it and About's version, only in the notes below the figures and in About: "The tax-supported and rate-supported totals add up to a little more than the whole City's, because money that one group pays the other is counted in both." No figure changes. It's in (e641563).
  - The corporate accounts' note under By program, the COVID-19 note on three of those accounts, and the grey for refunds stay as built.
- **Henrik tried 1.3.0 on a phone: good** (2026-12-24: "it looks good. wait for the review before deploying"). So the deploy waits for the review.
- **cbrief-057 waits for that review,** because its build would replace the one being reviewed.

**pbrief-017 is done** (8ffaece). Its last look found that the whole City's Trend totals don't fit on a narrow phone, so cbrief-055 now covers that.

**Net cost stays in the Measure menu** (Henrik, 2026-12-24: "I don't want to remove net cost if that loses anything"). It would: it's the only balance for services, activities and functions, the only one that can be charted for several programs, and the whole City's gives the operating surplus. cbrief-055 adds a line saying that it leaves out transfers. An idea for later: "Taxes and general revenue" as a measure of its own, one figure for each program.

**Approved, and [cbrief-055](cbrief-055-all-the-money-measures.md) is written from it** (Henrik, 2026-12-24: "yes to all five recommendations and the two trend notes"). The history: **[pbrief-017](pbrief-017-who-pays-measure.md),** a combined measure that shows who pays for each program (Henrik, 2026-12-24). It can run beside cbrief-054, because it changes no dashboard code. The remainder is named "Taxes and general revenue" (Henrik, 2026-12-24). Since then (Henrik, 2026-12-24): two measures, "Where the money comes from" and "Where the money goes", for the combinations only. Revenues and Expenses keep their names and figures. **Names settled** (Henrik, 2026-12-24: "'all' helps"): "Where all the money comes from" and "Where all the money goes", because Alex's page has sections with the names without "all", which mean outside revenue and expenses only, without transfers. The two notes are on federal shelter funding and Court Services' fines, both 2024 to 2025.

**Approved: new wording about Alex Freeman's page** (Henrik, 2026-12-24: "wording approved", and the last sentence after the check below; the page is "very well done", and its linear layout and our dashboard are "highly complementary"). It's live on the front page and in the About text.

> For a clear-eyed overview of the restated City of Toronto budgets, see [Alex Freeman's independent analysis](https://freems88.github.io/budgetpedia-toronto-analysis/). It takes you through the budget from top to bottom on one page. Our dashboard lets you explore the same budgets for yourself, so the two go well together. His list of points for readers also helped us review ours. His work is [on GitHub](https://github.com/Freems88/budgetpedia-toronto-analysis). We compared the main figures on his page with ours on December 24, 2026, and they matched.

**The figures on Alex's page, checked on December 24** (Henrik asked for it): the main ones match ours. The planner compared the data files that the page loads (built that morning from cf6055d; nothing in `output/`, `mappings/` or `data/` has changed since) with our own files.
- To the dollar, or within a few dollars of rounding in sums: every statement line for all eight years, after inflation and per resident too; expenses for the 51 programs in every year; revenues and expenses by program and who runs it, 2026; the changes by program; who makes the surplus; reserve transfers by program; the steps from the City's totals; and the staffing figures.
- The program tables leave out charges between divisions, and say so. That makes some programs differ from the dashboard: Toronto Police Service for 2026 is $1,685.2 million there and $1,619.3 million in ours.
- Not checked: the parking ticket figures, the detail inside a program, the named reserve funds, the wording of the notes, and how the charts draw the figures. The expenses by kind of service were checked as yearly totals only.
- It shows that the page copies our figures correctly. It says nothing about whether our restatement is right.

**After that:**
- Activity matching and small multiples.
- **A one-page support table for the whole City** (**the next piece after cbrief-057**, Henrik, 2026-12-24; it starts with a design brief, and mock-ups for Henrik to judge; from a 2024 table that Henrik made earlier). One row for each group, and three columns: operating deficit or surplus, internal transfers, and what's left for "Taxes and general revenue". Groups that need support come first, then the ones that provide it, and the last figure is the property tax. It would take in the idea of "Taxes and general revenue" as a measure of its own.
  - **Scope** (Henrik, 2026-12-24: "agreed, first two levels first, 'what if' separately"): first the table for one year, then two years side by side, to show which groups drove a change in property tax.
  - **"What if" is a separate design, later:** change a group's figure and see the property tax that it implies. It has to show its assumptions, because not every dollar can be cut alone: some costs are set by law or contract, and cutting a cost-shared program can lose the provincial money too.
  - **The property tax includes the special levies** (Henrik, 2026-12-24: "I prefer to have them in as we have them now, because it's more complete and honest"). They explain the gap from Henrik's earlier 2024 table, which had $5,303.8M. The City's levy of $5,658.7M less $354.8M of special levies is $5,303.9M. Today's line, $5,678.5M, also has $19.8M net of supplementary taxes, a smaller levy and tax write-offs.
  - **Still to trace in the design brief:** the support that the groups need is $92.3M higher in the earlier table (1.5%), mostly in Community and Social Services ($55.0M) and Agencies ($38.9M).
- The TTC's split between its two programs: use the budget book's Wheel-Trans total instead of the split by pay? Decide it when 2027 is prepared (cbrief-050, question 2).
- The `prepare-staff-positions` skill has been tested on 2020 only. Its first real use will be 2027.

**Not checked by anyone:** the dashboard in Safari, in Firefox and on an iPhone. Henrik has tried cbrief-053's build on an Android phone.

**Drive:** all 325 source files are there (December 23).

**Usage:** 7% of the week and 10% of Fable on December 24, at about 11 AM (Henrik's reading). The reading before it was 66% and 98%. Both reset on Sunday, December 27, at 12:00 AM. Budgetpedia stays on Opus, which leaves Fable to Workboxes (Henrik, 2026-12-22). Ask about a cap for the new week.

**Workboxes** has priority on this machine. Ask its planner before any build, browser or full-CPU script, and check `ps` just before starting. When it sends a hold, Budgetpedia runs no browser, build, dev server or full-CPU script until "clear" or a granted gap. Pass each hold to every running coder.

## Still open from earlier days

**The combined table of all eight years** (Henrik, 2026-12-22). The dashboard shows the figures, but people working in their own tools need every row of every year in one file. The front page promises it as "Next". The terms are settled, and [cbrief-056](cbrief-056-all-years-one-table.md) is written from the eight agreed points (Henrik, 2026-12-24). It's done; see the carryforward above.

**Matching activities across years** (agreed, Henrik, 2026-12-22, for after the deploy). Programs, services, categories and sub-categories are matched by code. Commitment items won't be.
- There are 306 to 337 activities a year and 709 different names over the eight years, of which 96 are in all eight.
- Only activities in services with two or more named ones need it, because the outliner skips the others. In 2026 those are 216 activities, with 29% of gross expenses.
- Split it by group of programs, over two or three briefs. Each brief has two lists: names that are the same or differ only in spelling, for approval in bulk, and the judgement calls, for Henrik to read.
- A name with no partner in other years gets its own code, and its line starts or stops. Nothing is guessed.

**Rules that hold since the dashboard's deploy:**
- Our own labels (statement lines, lens groups, display labels) are fixed, because links use them. A rename needs a line in `web/dashboard/src/link-renames.json`.
- [Alex Freeman's page](https://freems88.github.io/budgetpedia-toronto-analysis/) reads our files from GitHub every day, so keep them stable (the rule in `CLAUDE.md`). Our credit to him says that his list of points helped us review ours. It doesn't call him a reviewer, because he hasn't checked the restatement. If he does, that can change.

**For each year's next spreadsheet revision:** add the notice that our own work is under CC BY 4.0 (agreed, Henrik, 2026-12-22). The published revisions have only the City's licence notice.

**Not checked:** the links in a PDF saved from Safari.

**Small follow-ups from the joint review of December 20,** for the next brief that touches these files:
- `ai-scripts/check_page.py` has two gaps, which no page used then. It follows a redirect without testing the new address, so it could request secure.toronto.ca. It also doesn't recognize that host name with a dot at the end. Both are still in the code (December 24).
- Four small wording points on the pages ([cbrief-033](cbrief-033-update-pages.md), follow-up 5).
- For the skill: after a total moves, list every figure on the page that is about the size of a total, and account for each one. Searching only for the old totals misses the what-ifs.
- The corrections to the pages after that review (four what-ifs and one sentence) haven't been reviewed. The pages say so.

**Tool still missing:** `scripts/export_summaries.py` can't read the 2021 budget book's table headings yet (cbrief-024).

**In January: redraw the chart** when Statistics Canada publishes the 2026 price index. `scripts/export_chart.py` stops until its 2% estimate is taken out, there and in the note on inflation. The words next to the chart are in that script, and Henrik approves changes to them. The chart's figures and the reasons for them:

- The City's budget is the detailed budget adjusted so that it balances (Henrik): 2019 to 2021 balance as published. For 2022 to 2026, J01 to J03 supply what the City's files leave out but imply, which gives the published revenue total.
- The City's 2026 figure stays as published, with the note about its dip (Henrik).
- The special levies are in the normalized revenues, as property tax. The contribution to reserves that matches them is a transfer (C04), so they raise the operating surplus by their full amount: $84.6 million of $1,691.9 million in 2019, and $458.8 million of $1,249.1 million in 2026. The note says that they're included (Henrik, 2026-12-20).

**Worth remembering**

- **The City's file not balancing.** The files show the gap in every year from 2022 to 2026, and none in 2019 to 2021. The budget books confirm the cause for 2024 to 2026, and the amounts for 2023. State the gap as a fact, without judging it.
- **The budget book's total.** It includes transfers inside the City and debt principal, and it leaves out the special levies. Showing what the total looks like without the transfers and principal is the reason for this project. The spreadsheet's "From City to normalized" sheet shows each step.
- **Where the detailed budget and another City document differ,** use the detailed budget's figure. The other is evidence (Henrik, 2026-12-19).
- **Offsets.** Offset a corporate item only if it's a cost of raising that revenue, or a recovery of that expense. The City's heading doesn't decide it (Henrik, 2026-12-19).
- **Credit Budgetpedia and Henrik Bechmann by name** on everything published, and say that it's a draft prepared with an AI assistant.
- **Source files on Drive.** All 325 were there on 2026-12-20. Henrik uploads files over about 7 MB, which are too large for the planner's connection. Run `python3 ai-scripts/check_drive_sources.py` after saving a source file and at the close of the day. Henrik uploads new ones, or the planner does when Henrik asks. The explanation pages link to the City's copies. They could also link to ours, most usefully for the council agenda items.
- **Usage.** Ask before larger work, because Workboxes shares the allowance. As a guide, cbrief-018 (a whole year's output and page) took 28 minutes of working time, 43 replies and about 105,000 output tokens. A small correction like cbrief-017 took 8 minutes and 18 replies.

## Scope for now

Detailed budgets -> statements (Henrik, 2026-12-18). Each year's detailed budget goes in, and a statement that reconciles to it by category comes out. Widen it in steps later. Henrik agreed that three things wait: the full budgets of organizations such as TCHC, the note 21 reconciliation, and the view by function. The budget book is used only as a check.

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

4. **Terms: settled** (Henrik, 2026-12-24: "yes, I agree with all eight"). They're in `CLAUDE.md` and [the terminology note](../notes/2026-12-18-terminology-draft.md).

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

## Published files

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
