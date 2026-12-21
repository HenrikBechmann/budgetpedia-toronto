# Agenda

What the daily planner session works from: open questions, what comes next, and ideas that aren't ready for a brief. Remove an item once it's settled and recorded in a brief, a mapping or the skill. Older versions, with the settled items in full, are in this file's git history.

Last updated: 2026-12-20

## Carryforward from Saturday, December 19, 2026

For the next planner session, which should have a name that starts with "Budgetpedia Agenda". Workboxes comes first, so a missed day just means Henrik is busy there. Remove this section once its items are settled or moved below.

**Where things stand**

| Year | Output and page | Spreadsheet |
|---|---|---|
| 2026 | Reviewed | Revisions 1 and 2 published |
| 2025 | Reviewed | Revision 1 published |
| 2024 | Reviewed | Revision 1 published |
| 2023 | Reviewed | Revision 1 published |
| 2022 | Reviewed 2026-12-20 ([cbrief-021](cbrief-021-restate-2022.md)). Follow-ups made and reviewed in [cbrief-022](cbrief-022-spreadsheet-2022.md) | Revision 1 published |
| 2021 | Mappings approved 2026-12-20 ([pbrief-006](pbrief-006-plan-2021.md)). Output and page built and reviewed the same day ([cbrief-024](cbrief-024-restate-2021.md)) | Revision 1 published ([cbrief-025](cbrief-025-spreadsheet-2021.md)) |
| 2020 | Mappings approved 2026-12-20 ([pbrief-007](pbrief-007-plan-2020.md)). Output and page built and reviewed the same day ([cbrief-026](cbrief-026-restate-2020.md)). Follow-ups made and reviewed in [cbrief-027](cbrief-027-spreadsheet-2020.md) | Revision 1 published |
| 2019 | Mappings approved 2026-12-20 ([pbrief-008](pbrief-008-plan-2019.md)). Output and page built and reviewed the same day ([cbrief-028](cbrief-028-restate-2019.md)). The two sentences that the review found were corrected (Henrik's approval) | Revision 1 published ([cbrief-029](cbrief-029-spreadsheet-2019.md)), after the review's three corrections |

**Decided (pbrief-009):** Henrik approved all seven questions on 2026-12-20 (see its Approval section), with the briefs run in pairs to finish the same evening. Queued: [cbrief-030](cbrief-030-update-tools.md) (the page checker skips secure.toronto.ca) alongside [cbrief-031](cbrief-031-update-mappings-output.md) (mappings and output, rounded to the cent). Then [cbrief-032](cbrief-032-update-spreadsheets.md) (scripts and spreadsheets) alongside [cbrief-033](cbrief-033-update-pages.md) (the pages). Then one review of all four, as planned in cbrief-033. Then the planner publishes the eight new revisions and updates the front page, with Henrik's approval. When the links to the new revisions go on the pages, take out "is coming", and add a line to each page's change list saying that the spreadsheet's Changes sheet also lists changes to the spreadsheet's own layout and wording (Henrik, 2026-12-20, cbrief-033's question).

**A chart on the front page** (Henrik, 2026-12-20), after the new revisions are published. Directly under budgetpedia.ca's main heading, a line chart "(inflation adjusted)", 2019 to 2026, in 2026 dollars: the City's gross operating budget as published, the normalized revenues, and the normalized operating surplus. Toronto price index from `data/summaries/`; 2026 estimated at 2% (the Bank of Canada's target), said in the note, and redrawn when Statistics Canada publishes 2026 in January. The City's figure is the detailed budget adjusted so that it balances (Henrik, 2026-12-20): 2019 to 2021 balance as published; for 2022 to 2026 add the added rows J01, J02 and J03 (Toronto Water's and Solid Waste's money for capital, and the Parking Authority's surplus), which the City's files leave out but imply. It then equals the published revenues: $13,553.6M, 13,672.5, 14,205.1, 15,228.4, 16,468.0, 17,474.3, 19,273.6 and 19,322.5 (2019 to 2026, before inflation). The note says so. A second note, next to the chart, is about the special levies (Henrik, 2026-12-20): the City's line is higher than the budget books' totals, by $84.6 million in 2019 rising to $458.8 million in 2026, and most of the difference is the special levies, property taxes that Council sets aside for capital (in 2019, the City Building Fund and the Scarborough subway). The detailed budgets include them and the books' totals leave them out. The Toronto Atmospheric Fund adds $5.6 to $9.4 million a year from 2020 to 2023. Amounts and pages are in `notes/known-data-problems.md`; check each figure against it before publishing. The City's 2026 figure stays as published, with a note about its dip (Henrik, 2026-12-20): until 2025 the City listed money recovered from the capital budget as revenue ($308.6M in 2025), and in 2026 it subtracts it from expenses instead ($337.5M). With the 2026 amount added back, the City's line is flat from 2025 to 2026. The normalized lines treat this money as a reduction of expenses in every year. A draft of the chart and the page is made, in the planner session's scratch folder (`chart/chart.py`, `chart/page.py`). Rerun it after the review, and move the scripts into `scripts/` when the page is approved. A CSV of the plotted figures. Made with Altair. Henrik sees it before it's deployed.

**Decided (cbrief-029 review)** (Henrik, 2026-12-20). The list of restricted reserve funds has ten, with Kids @ Computers ($1.5M) and Social Housing Federal at $2.8M, $85.9M in all, and uses the 2019 name National Child Benefit Support. The C01 reason in `mappings/2019.classification.csv` says the same. The internal-charges note no longer cites p. 136 for more than it says, and the Green Lane note gives the $1.9M effect if the pair comes out. A cell comparison with the reviewed draft showed only those notes and the time changed. Published as 2019 revision 1, sha256 a91ab695…

**Decided (cbrief-028, question 1):** the C01 reason now says "Parks 1,950", not "Parks 1,458" (Henrik, 2026-12-20). Only the text changed, in `mappings/2019.classification.csv` and `output/2019.reconciliation.csv`.

**Decided for 2020** (Henrik, 2026-12-20). All six questions are settled as recommended, in the Approval section of [pbrief-007](pbrief-007-plan-2020.md). The operating surplus is $1,821,276,042.69. The approved mappings and the expected totals are in `mappings/`.

**Decided for 2021: row 4951** (Henrik, 2026-12-20). The $5,000,000 of `Sundry Revenue` in Non-Program Expenditures keeps lowering expenses (rule C22). It may be the reserve draw that Council approved for the vacant home tax (2021.EX21.2, PDF p. 26), but nothing ties the two together. The page already says so. If it is that draw, the surplus is $5.0 million (0.3%) lower.

**Left over from [cbrief-024](cbrief-024-restate-2021.md):** `scripts/export_summaries.py` can't read the 2021 budget book's table headings yet. Henrik clicked the page's link to agenda item 2021.EX21.2 on 2026-12-20, and it opens the right item.

**Rows labelled "from current" and "to current"** (Henrik, 2026-12-20). Contribution from current is an internal transfer to capital: 2021 row 217. The other rows with these labels are City programs paying each other, so they are inter-divisional charges and recoveries. The 2021 mappings have both. The evidence is in [pbrief-006](pbrief-006-plan-2021.md), question 9.

- *2022 to 2026:* make the same change in the update of all years, in the mappings, outputs, pages and spreadsheets. The surplus of each year stays the same. The internal charges line, zero now, becomes +$1,480,342.72 in 2022 without row 18255, or +$2,834.52 with it, −$168,900.15 in 2023, −$721,019.00 in 2024, and −$256,080 in 2025 and 2026.
- *To ask then:* 2022 row 18255 ($1,477,508.20) is in the same program as 2021 row 217. It nearly balances the other 2022 rows, so it looks like an internal recovery and not a transfer to capital.
- *2019:* use the decision when planning it, as 2020 did.

**Left over from the review of [cbrief-022](cbrief-022-spreadsheet-2022.md)** (its follow-ups 2 to 4), mostly settled:

- The script now names the City's row labelled "Debt Charges", and the two layout points on the Open items sheet are fixed (cbrief-025). The published years get both in the update of all years, and their Changes sheets must list them. The lines are in `WORDING_ONLY`, so the new lists for 2022 to 2024 should include those two. Fix the "Why" heading on the Rules sheet then too: it sits slightly left of its text. Also make the script stop when a year leaves out a code that its rows use, even if the year's own block has words for it (cbrief-027 review, follow-up 2). And make it stop when a year with its own step for a code has no words of its own for it, instead of falling back on the shared words: in cbrief-029's break tests, 2019 without its J03 words got the shared ones, which say that the City's file leaves the Parking Authority's surplus out. That's false for 2019.
- The Report's two lessons for the skill, and the review's one, are in [cbrief-023](cbrief-023-page-check-tool.md).

**Google's downloads round some figures** (found 2026-12-20). On screen, the Google Sheets for 2022 and 2023 show every figure to the cent. If a reader downloads one from Google as .xlsx or .ods, large amounts on "By City category" and "Rules" are rounded to 10 digits, so some totals are off by up to $1. Our own .ods files are exact. The other years weren't checked. In the update of all years, see whether another formula avoids it.

**The unexplained corporate fees are disclosed** (agreed, Henrik, 2026-12-20). Each year from 2022 to 2026 has a row of $20.4 to $31.6 million in Non-Program Revenues, labelled only as fees and service charges. The five pages now say so, and so does the 2022 spreadsheet. The other years' spreadsheets get the note when all the years are updated together.

**Decided for 2022** (Henrik, 2026-12-20). Row 5167, $95.1 million of unexplained `Other Services`, stays in Outsourcing and is disclosed. The page cites the approved budget notes. One brief covers the follow-ups and the spreadsheet. The review's two small points about `scripts/normalize_year.py` (follow-up 4 in [cbrief-021](cbrief-021-restate-2022.md)) wait for the next brief that changes that script, probably the 2021 coding brief.

**Approved budget notes for 2022** (collected 2026-12-20). `data/budget notes/` now has the approved versions of the six 2022 program notes, next to the staff versions. Operating totals are the same for five. Shelter's approved budget is $1,252.753 million gross, and staff recommended $1,252.569 million (PDF p. 11 in both). The 2022 review confirmed that the page can cite the approved versions. Their addresses are `https://www.toronto.ca/wp-content/uploads/2022/04/` and then the part of the file name that starts with the code, such as `964a-Exhibition-Place-Budget-Note.pdf` (all six checked 2026-12-20).

**Decided for 2021** (Henrik, 2026-12-20). All eight questions are settled, in the Approval section of [pbrief-006](pbrief-006-plan-2021.md). For planning 2020 and 2019: both years label the Toronto Water and Solid Waste contributions as going to reserves, like 2021 (Toronto Water rows 18635, $867.5 million in 2019, and 15976, $921.2 million in 2020, and several Solid Waste rows).

**Documents for 2020 and 2021** (collected 2026-12-20). 64 files for 2020 and 67 for 2021 are in `data/budget notes/`, and in `data/MANIFEST.sha256`. For whoever plans these years:

- There are 57 program budget notes for each year, posted in April after Council's approval. They come from the City's pages for the 2020 and 2021 budgets. Those for 2021 all say "approved" above the recommendations. For 2020, 55 say "approved" or "adopted". Solid Waste still says what staff recommend (PDF p. 6), and Toronto Community Housing has no recommendations page.
- Some of the approved notes still have staff's wording in their tables. Check each figure's heading before quoting it as approved.
- The other files come from the Budget Committee's and Council's agendas: the staff reports with their appendices, briefing notes, reserve forecasts, and Council's February 2021 reports on the land transfer tax and the debt limit. The figures in the staff reports, appendices and forecasts are what staff recommended.
- Debt principal repaid: $402 million in 2020 (2020 report, PDF p. 81) and $471 million in 2021 (2021 report, PDF p. 26). The year before, the reports listed $469 million due in 2020 (2019 report, PDF p. 64) and $536 million due in 2021 (2020 report, PDF p. 81). 2019 has the same kind of gap, so look for one explanation.
- Corporate reserve draws: for 2021, Appendix 3 of the staff report (`backgroundfile-163792`, PDF p. 11) lists them. For 2020, start with briefing note 34 and its appendix.
- No briefing note on parking tags was found for 2020.

**Documents for 2019** (collected 2026-12-20). 32 budget documents are in `data/budget notes/`, and the 2019 and 2018 annual financial reports are in `data/financial reports/`. They are in `data/MANIFEST.sha256`. For whoever plans 2019:

- The 2019 report's file name says "Final Draft", but it has the auditor's signed report of December 16, 2020 (PDF p. 43), and the word "draft" isn't in its text.
- Debt principal: the 2018 report lists $462 million due in 2019 (PDF p. 76). The 2019 report says $351 million was repaid (PDF p. 64). Find out why they differ before choosing one.
- The budget notes and reserve forecast show what staff recommended. The Budget Committee's detailed schedules are later, but still not Council's final figures. The notes prepared for Council on March 7, 2019 list changes up to that point.
- No list of corporate reserve draws like the one for 2022 to 2024 was found. The reserve forecast shows them account by account.
- The $91.6 million labelled as a reserve fund draw in Non-Program Revenues (row 15951) equals the line for provincial gas tax in the detailed schedules (PDF p. 3).
- The workbook's gross total, $13,553.6 million, agrees with the book's rounded $13,553 million (PDF p. 96).
- Not downloaded: the notes for about 20 smaller programs. Their addresses are in the saved agenda item EX2.5.

**The two Exhibition Place pairs.** Matching rows may count the same money on both sides. The surplus is the same either way. The figures by year are in [notes/known-data-problems.md](../notes/known-data-problems.md).

- *The $969,110 pair: decided* (Henrik, 2026-12-20). Take it out of revenues and expenses in all eight years, in the update of all years. Until then it stays as published and disclosed. Rows, expense then revenue: 14698 and 14702 (2019), 3501 and 3507 (2020), 3431 and 3434 (2021), 3331 and 18548 (2022), 3616 and 3630 (2023), 3415 and 3419 (2024), 3853 and 3860 (2025), 3658 and 3664 (2026). The evidence is in the Report of [cbrief-026](cbrief-026-restate-2020.md): the 2020 budget note says that it's a City subsidy for the Royal Agricultural Winter Fair's rent (PDF p. 17).
- *The larger pair* ($3,773,111 in 2023) is still to decide, for all years together.

**Revenue from the City's own boards** (found by pbrief-008). `Cont - Local Boards` is counted as outside revenue, but the payers are probably the City's own boards: $27.7M in 2019, $29.0M in 2020, $30.1M in 2021, $26.7M in 2024, $27.3M in 2025 and $28.7M in 2026. 2022 and 2023 use other labels, so look for it there. Treating it as internal would lower revenues and expenses equally. Decide it in the update of all years (Henrik, 2026-12-20). Decide the `Trans Fr Parking` rows in programs at the same time (cbrief-028): in 2019, 8 rows come to $6.6M, besides the Parking Authority's $51.7M dividend in Non-Program Revenues (row 15959). With `Cont - Local Boards`, that is $34.3M in 2019.

**The Toronto Hydro dividend on the 2021 and 2022 pages.** Both mention the dividend inside investment income, but not who we think pays it. Add that in the update of all years (cbrief-026 Review, follow-up 1).

**`ai-scripts/check_page.py --web` and secure.toronto.ca.** In cbrief-028 it sent 4 requests to secure.toronto.ca (agenda items EX2.2 to EX2.5), which refused them (403). Make it skip that site and list those links as not checked.

**A tool to render PDF pages as images without poppler** (suggested by cbrief-029). Small, for `ai-scripts/`, when a brief next needs page images.

**"Developers" for Planning Act money** (cbrief-029 review, follow-up 4). The budget book says "Contributions from property owners" (2019 book, PDF p. 54). The shared words for C19 and R20 in `scripts/product_notes.py` and the 2019 page say "from developers". In the update of all years, say "Planning Act money from property owners (mostly developers)", or just "Planning Act money", in every year.

**The 2019 page's 72% what-if** (cbrief-029 review, follow-up 5). "With 72%, the surplus is $1,787.5 million" works from the rounded share. When the page is next changed, work it out from the typed $462 million: $98.7 million lower, not $95.6 million.

**Amounts with a fraction of a billionth in `output/`** (cbrief-028 review, follow-up 2). The City's workbook stores 2019 row 9107 as 21,525,851.509999998, so the 2019 balance is written as `-2E-9`. 2020 has the same kind of thing (`4E-9`). In the update of all years, round the amounts in `output/` to the cent, or say in `notes/known-data-problems.md` why they aren't.

**Published files that must stay put.** Don't trash, move, rename or replace them. The checksums are in `data/products/revisions.csv`, and later versions get a new revision number. All are in the public [Products folder](https://drive.google.com/drive/folders/1MWNpQPfH4vQ2Iy3GdlIYT2yiZ8SON32q).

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

This repository is public too, and [linked from Bluesky](https://bsky.app/profile/henrikbechmann.bsky.social/post/3n4zzfubeqk2d).

**Worth remembering**

- **The City's file not balancing.** The files show the gap in every year from 2022 to 2026, and none in 2019 to 2021. The budget books confirm the cause for 2024 to 2026, and the amounts for 2023. State the gap as a fact, without judging it.
- **The budget book's total.** It includes transfers inside the City and debt principal, and it leaves out the special levies. Showing what the total looks like without the transfers and principal is the reason for this project. The spreadsheet's "From City to normalized" sheet shows each step.
- **Where the detailed budget and another City document differ,** use the detailed budget's figure. The other is evidence (Henrik, 2026-12-19).
- **Offsets.** Offset a corporate item only if it's a cost of raising that revenue, or a recovery of that expense. The City's heading doesn't decide it (Henrik, 2026-12-19).
- **Credit Budgetpedia and Henrik Bechmann by name** on everything published, and say that it's a draft prepared with an AI assistant.
- **Source files on Drive.** All 325 were there on 2026-12-20. Henrik uploads files over about 7 MB, which are too large for the planner's connection. Run `python3 ai-scripts/check_drive_sources.py` after saving a source file and at the close of the day. Henrik uploads new ones, or the planner does when Henrik asks. The explanation pages link to the City's copies. They could also link to ours, most usefully for the council agenda items.
- **Staff positions.** [cbrief-015](cbrief-015-staff-position-notes.md) has five lessons to add when the skill covers them.
- **A Rules sheet in the spreadsheets, starting with 2022** (Henrik, 2026-12-20). One list of every code in the Rows sheet's "Change rule" and "Group rule" columns: the code, its plain meaning, the reason, the rows and the dollars. Include D01, D02 and the added entries (J). Take the reasons from `mappings/`, and make the rows and dollars formulas over the Rows sheet. It's in [cbrief-022](cbrief-022-spreadsheet-2022.md). The published years get it in the update of all years.
- **Spreadsheet wording.** The changes from [cbrief-010](cbrief-010-spreadsheet-checks.md) wait for the next revision of 2025 or 2026 that also changes figures.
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

1. Yearly statements back to 2019. The documents for 2019 were collected on 2026-12-20.
   - Then one update of every year to the latest form (agreed, Henrik, 2026-12-20). See "The update of all years" below.
2. A combined table of all the years, in nominal dollars.
3. The same table adjusted for inflation, in 2026 dollars. The base year moves forward every year.
4. A chart of table 3.
5. Measures: a combined table per 100,000 population.
6. Average direct cost per staff position.
7. Then consider the dashboard: drilling down, comparisons and trend lines that the user chooses, each shown as graphs and numbers.

After that, something similar for the audited statements. The `statement_base` column is there to keep the two apart.

**The update of all years** (agreed, Henrik, 2026-12-20). If 2019 isn't ready, go ahead with 2020 to 2026 (Henrik, 2026-12-20). When the yearly statements are done, bring every year's page and spreadsheet to the same form, as new revisions. The published files stay where they are. Until then, revise a published year only to correct something that matters under the stopping rule. Claude's suggested order:

1. Settle what affects all years: the larger Exhibition Place pair, the terms, and any rule that a later year showed should change.
2. Compare the rules across all years, and explain or remove each difference.
3. Rebuild and review all the years together, with the Rules sheet and the waiting wording changes.
4. Publish them together, then build the combined table from them.

**A general version of the skill, to share** (agreed, Henrik, 2026-12-20). After the update of all years, plan a version of `prepare-budget-year` that other people can use, such as for another city's budget.

- Separate the method from the Toronto details, and change "Henrik approves" to the person responsible.
- It can't run alone now. It relies on this project's scripts, mappings and files.
- If possible, try it on another city's budget before sharing it.
- Say what testing it has had: Toronto only, reviewed by separate Claude sessions, not by another person.
- The present version can be shared now by its link. It's already public on GitHub, under CC BY 4.0. A search found no email addresses, passwords, keys or local paths in it (checked 2026-12-20).

**Trend analysis and the web site** (Henrik, 2026-12-20). Once the combined table is done, do some trend analysis before the dashboard. Henrik expects the dashboard to revive or replace budgetpedia.ca, hosted on Firebase, and prefers React, though that's open for discussion.

- Trend charts (agreed, Henrik, 2026-12-20; to be revisited for the dashboard): use Altair, a Python chart package. It saves each chart as a Vega-Lite file, which a React page can also show. Install it when the combined table is ready. A trial install on 2026-12-20 found no conflict with the project's Python.
- Dashboard (Claude's suggestion, not agreed yet): React and TypeScript, as a static site on Firebase Hosting. The scripts write small summary files for it, so it needs no database to start. Choose its chart package after the trend analysis shows which charts are useful.
- The old site is retired (2026-12-20). Henrik deleted its DigitalOcean server, and the `tabs`, `pubs`, `prototype`, `org` and `db` addresses that pointed to it. The server no longer answers (checked 2026-12-20). A full copy, the snapshot `budgetpedia-ca-final-2026-12-20` (15.25 GB, $0.76 a month), is in Henrik's DigitalOcean account and can be turned back into a server. It should include the old databases, which nobody looked at. `org` was a 2017 blog that Henrik doesn't need. `tabs` was almost certainly an earlier name for `pubs`: the archived `pubs` README is titled "wwwtabs", and its home page is the same size as the one `tabs` served (2,530 bytes). An older snapshot from 2017 ($0.42 a month) is there too. The public files of the main site and `pubs` match Henrik's archived copy, and GitHub (`rafic20/budgetpedia-html`) has the latest `prototype`, except that its 11 PHP pages couldn't be compared.
- The new site (Henrik, 2026-12-20): start completely fresh. Claude created an empty Firebase project, `budgetpedia-ca`, on Henrik's account that day. The old Firebase project isn't on that account. The newer prototype is saved beside the old one in Henrik's archive folder. `pubs` and `prototype` won't move to the new site: Henrik wants a clean Toronto dashboard for now, and may review that later. **The first page is live** at [budgetpedia-ca.web.app](https://budgetpedia-ca.web.app) (approved, Henrik, 2026-12-20), and its files are in `web/`. **[budgetpedia.ca](https://budgetpedia.ca) now shows it,** with a secure certificate (checked 2026-12-20). `www.budgetpedia.ca` was added in Firebase and at easyDNS on 2026-12-20, and its secure address redirects to `budgetpedia.ca` (checked 2026-12-20).
- Phones (Henrik, 2026-12-20): for a simple start, the dashboard is a one-page app with a small desktop-size area that phone users scroll around on. The first page doesn't need this, because it fits a phone as it is.

**A page for outside reviews and commentary** (idea, Henrik, 2026-12-20, not decided). Outside interest is welcome. On 2026-12-20 Henrik found an independent analysis built on our published spreadsheets (freems88.github.io/budgetpedia-toronto-analysis). It credits Budgetpedia under CC BY 4.0 and reads our `output/` files. Claude's suggestions for later: a page on budgetpedia.ca that links to outside reviews and analyses, says how to send a correction, and lists the corrections that came from outside, with the revision that made each one. Until then, note any change to the layout of the files in `output/` in the pages' change lists, because outside pages read them.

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

- **A view by function (outputs).** Mobility, utilities, health and so on, as a second way to see the same totals. May the row assignments in Henrik's 2021 spreadsheet be the starting point? They are later than the original Budgetpedia site and Henrik's own, but would need approval for 2026.
- **Other years against their budget books.** 2023 to 2026 are reconciled; 2019 to 2022 aren't. The 2026 summary tables are in `data/summaries/`; the other years' aren't extracted yet. `scripts/export_summaries.py` stops on 2025, because some printed totals don't match the lines that it reads, mostly the corporate accounts' expenditures. Find out whether the book or the script is at fault. Henrik may be able to find the City's original spreadsheets for them.
- **Reconcile to the City's own converted budget.** Henrik pointed out that a note in the financial statements turns the approved budgets into a budget comparable with the actuals (2026-12-18, for another day). It is note 21 in the 2025 report (PDF p. 73; also pp. 10 to 12). It starts from the operating (17,034), capital (6,149) and non-levy (2,240) budgets and the consolidated entities (4,075), in $ millions, then adjusts expenses down by 11,319 to 18,179. Henrik's reading is that much of the capital budget ends up in operating. The note doesn't show how much: its capital adjustment (3,163) combines capitalized spending and amortization. Two figures already help:
  - **Debt interest estimate.** The note removes 552 of debt principal for 2025 (p. 12). That is 57% of the 2025 workbook's debt charges (968.5), which leaves 43% for interest. It is now the 2025 estimate. Our 2026 estimate is 42%, from the previous year's schedule, until the 2026 report is out.
  - **The 2025 gap.** Operating plus non-levy is 19,274 for both revenues and expenses. The 2025 workbook has the same revenues (19,273.6) but expenses of only 18,131.3. The 2025 budget book confirms the difference, 1,142.2 (PDF p. 103).
- **Statements based on the audited accounts** (Henrik, 2026-12-19, reported by the cbrief-005 session). Henrik expects a later skill to start from the audited statements instead of the budgets. Every line of `output/2026.statement.csv` now has a `statement_base` column, "City of Toronto budgets", so the two can't be confused. Related to the note 21 item above.
- **Comparisons across years, after the baseline** (Henrik, 2026-12-18). Adjust for inflation with Statistics Canada figures for Toronto, and show amounts per 100,000 population. Both need updating every year. Keep the nominal figures beside the adjusted ones. The Statistics Canada figures are saved (2026-12-19) in `data/summaries/toronto.price-index.csv` and `toronto.population.csv`.
  - **Population is for the City itself,** every July 1 from 2001 to 2025. Earlier years, from 1976, come from two archived tables for the same area. The tables don't join exactly: the newer one is 5% higher in 1986 and 0.3% lower in 2001. The 2022 to 2025 figures can still be revised.
  - **Prices are for the Toronto metropolitan area,** because Statistics Canada publishes no price index for the City alone. Say so wherever it's used.
  - **The base year is 2026** (Henrik, 2026-12-19). **Still to settle:** what to use until the 2026 figures are out. The 2026 population and yearly price index should come out in January 2027. The price index measures household costs, not the City's own costs, so the pages should say that too.
- **Staffing measures for direct service costs** (Henrik, 2026-12-18). Source: Henrik's article, [A general performance metric for tracking City of Toronto staff operations](https://medium.com/@henrikbechmann/a-general-performance-metric-for-tracking-city-of-toronto-staff-operations-734f54922fb5), November 2021, read 2026-12-19 from the PDF in `data/articles/`. The council agenda items in `data/budget agendas/` give full-time equivalent staff, which could support measures such as direct service cost per position. [cbrief-013](cbrief-013-staff-positions.md) puts them in tables, finished 2026-12-19. Compare yearly totals, not the operating or capital columns, because the number of programs with a split changes every year. Next: match the 58 program rows whose names differ in their words from the detailed budget's, which needs Henrik's approval, and decide whether a measure counts capital positions. The City puts their cost in the operating budget and recovers it from capital projects (2023 budget book, PDF p. 150).
  - **The article's metric** is the support weighting: the direct costs that support staff, divided by the salaries and benefits of those staff. It was 27.87% for the whole City in 2021. It leaves out outsourced services, grants, financing, internal charges and corporate accounts. It needs dollars only. The article's table also shows positions, and salaries and benefits per position, which do need the name matches.
  - **Trial, 2026-12-19, on those choices, not published.** Direct service costs other than salaries and benefits, divided by salaries and benefits: 16.9% in 2024, 16.4% in 2025, 14.5% in 2026. With corporate accounts: 17.3%, 16.6%, 15.1%. These aren't comparable with 27.87%, because the article counts minor contracted services as support. Fleet Services went from 160% to 97% in 2026, when its positions went from 211 to 410.2.
  - **One assumption:** 2026 takes the recoveries off salaries (`Contra-Cap-S&B`, −$327.1M). 2024 and 2025 have them in a category of their own (−$250.2M and −$308.6M), which doesn't say what cost they recover. The trial takes them off salaries too. Most programs' amounts are close to their 2026 ones, which supports this.
  - **Decided (Henrik, 2026-12-19):**
    - No contracted services count as support.
    - Salaries are taken after recoveries from capital.
    - The refined products leave out the corporate accounts, unless the point is to compare budget totals.
- **A normalized capital budget** (Henrik, 2026-12-18, lower priority). The operating budget comes first. What "normalized" means for capital is still to be worked out. Starting points: we have no detailed capital files yet, only what the budget books and council agenda items say. The operating statement already shows the link between the two, $1,120.9M going to capital in 2026. That money should be counted once if the two are ever shown together.
