---
title: Answer every point in Alex Freeman's list of caveats
status: done 2026-12-23, in the planner session; proposals 1 to 4 approved by Henrik the same day, applied by cbrief-048; the reply to Alex is Henrik's to send
written: 2026-12-23
depends_on: the dashboard's deploy (cbrief-044 adds the About line that covers K19, approved by Henrik 2026-12-23)
---

# pbrief-016: Answer the outside list of caveats

## Brief

**Goal:** every point in Alex Freeman's `registry/caveats.csv` has one answer, approved by Henrik: already disclosed (where), to add (the words, and where), or not agreed (why). Henrik told Alex on 2026-12-22 that we would review all his points.

**Inputs:**

- His list: https://github.com/Freems88/budgetpedia-toronto-analysis/blob/main/registry/caveats.csv. It had 26 rows at commit cedfccb (2026-12-23), K01 to K28 without K03 and K04. The cbrief-039 Review compared an earlier version with 20 rows, so K21 to K28 are new since then. Check for later changes first.
- The rest of his `registry/` folder, for anything else that questions our figures. `pending-decisions.csv` was empty at that commit.
- Our pages in `docs/`, `notes/known-data-problems.md`, `web/dashboard/src/about.md`, `mappings/trend-notes.csv` and `mappings/program-scope-changes.csv`.

His list was drawn mostly from our own notes. So agreement between the two isn't independent evidence, and each figure still has to be checked against `output/` or a City document.

**Where each point stands** (the planner's first pass, 2026-12-23, by searching the files. It found where each subject is mentioned. It didn't check each of his figures or sentences, except where it says so.)

| Point | Subject | Our pages and notes | About text | First view |
|---|---|---|---|---|
| K01, K02 | Budgets, not actuals; no independent review | Every page | Yes | Disclosed |
| K05 | Expected COVID-19 support | 2021 to 2023 pages, trend note | Yes | Disclosed |
| K06 | Exhibition Place's matching rows | 2022 to 2026 pages | No | Disclosed; small |
| K07 | Unexplained corporate user fees | 2022 to 2026 pages | No | Disclosed; small |
| K08 | $95.1M of `Other Services`, 2022 | 2022 page | No | Disclosed. If it isn't an outside expense, the 2022 surplus is $2,102.7M, not $2,007.6M (4.7%), so consider the About text |
| K09 | $250.3M counted as federal shelter money, 2024 | 2024 page, as a judgement | No | Disclosed. It is 21.6% of the Federal support line, so consider the About text |
| K10 | Capital recoveries | Pages, trend note | Yes | Disclosed |
| K11 | Parking Authority's earlier earnings, 2021 | 2021 page; a trend note on the dividend | No | Disclosed; check that the trend note covers it |
| K12 | Water and Solid Waste's surplus, label change in 2022 | Pages, trend note | Yes | Disclosed |
| K13 | Capital from current, from 2024 | 2022 to 2026 pages, trend note | No | Disclosed |
| K14 | Special levies | Pages, front page | Yes | Disclosed |
| K15 | City Planning and Development Review, 2026 | A scope change for 2025; the Engineering trend note mentions Development Review | No | **Gap:** nothing on City Planning's drop |
| K16 | Interest and principal split | Every page | Yes | Disclosed |
| K17 | Revenue with no named payer | Every page | Yes | Disclosed |
| K18 | Refugee money requested, 2019 and 2020 | 2019 and 2020 pages | Yes | Disclosed |
| K19 | Reserves that work like costs | Weak points on every page, with the effect on the surplus | Approved 2026-12-23, added by cbrief-044 | Disclosed; settled |
| K20 | Toronto Community Housing | The pages | No | Disclosed; consider the About text |
| K21 | $78.1M against shelter grants, 2020 | 2020 page, trend note | No | Disclosed |
| K22 | Conservation Authority, 2019 | 2019 page, trend note | In part | Disclosed |
| K23 | The World Cup | 2026 page mentions three of its rows; a known problem | No | **Gap:** no total, and no trend note |
| K24 | Housing Development's grants, 2025 | Trend note, known problem | No | Disclosed; check the 2024 and 2025 pages |
| K25 to K28 | Public Health, Technology Services, Engineering, Environment & Energy | Trend notes | No | Disclosed; check that his wording and ours agree |

**The two gaps, in order:**

1. **K23, the World Cup.** Checked against `output/2026.normalized-budget.csv` and `output/2025.normalized-budget.csv`, on rows with "FIFA" in the service, activity or commitment item: $187.1M of expenses in 2026 (1.2% of all expenses, and 2.5% of the Outsourcing line), up from $55.5M in 2025. That rise is $131.6M of the $574.6M by which all expenses grew, or 23%. Revenue for it is $149.6M (0.9%). His figures agree. It passes the 1% rule, because it is a one-time cost inside a trend. Propose a paragraph for the 2026 page, and a trend note. Find out whether the 2025 page needs a line too.
2. **K15, City Planning.** Check his figures for City Planning, Development Review, and Engineering and Construction Services, in dollars and positions. Then propose a trend note that says what the files show, and keeps the inference (a reorganization) apart.

**Questions for Henrik:** the brief brings each with a recommendation.

- The World Cup paragraph and trend note.
- The City Planning trend note.
- Whether K08, K09 and K20 go in the About text's weak points. Leaning yes for K08 and K09, in one sentence, since each can move a main line or the surplus by more than 1%.

**Deliverable:** the completed table, with a checked answer for every row; the proposed words; and a short reply to Alex for Henrik to send or change. The changes themselves go in a coding brief.

**Out of scope:** changing `output/`, the pages, the dashboard or his repository. No requests to the City.

**Done when:**

- Every row of his current list has an answer, with the place on our side or the reason.
- Every figure quoted in a proposed text is checked against `output/` or a City document, cited by file and page.
- Any of his figures that differ from ours are listed, with the cause.

## Approval

Henrik, 2026-12-23: "all approved as written, go ahead and build". That covers proposals 1 to 4 below and the small fixes in cbrief-048, not the deploy. The reply to Alex (proposal 5) is Henrik's to send or change.

## Report

- **Model and usage:** Claude Opus 5.6, in the planner session, 2026-12-23. Last reading before it: 66% of the week.
- **His list:** 26 rows, unchanged since cedfccb. `pending-decisions.csv` is still empty. The rest of his `registry/` folder was read: nothing found there that questions our figures.
- **Changed nothing** in `output/`, `mappings/`, the pages or the dashboard. The approved changes are in [cbrief-048](cbrief-048-small-fixes-and-caveats.md).

### The answers

20 points need nothing from us, K25 to K28 among them. 5 get words below: K08, K09, K15, K20 and K23. One, K07, is attached to the wrong line on his side. "Checked" means that his figure was worked out again from `output/`, or read in the City document named.

| Point | Answer | Checked |
|---|---|---|
| K01, K02 | Already disclosed: every page's introduction and "Who has checked it", and the About text | Statements, not figures |
| K05 | Already disclosed: 2021 to 2023 pages, trend note, About | $1,519.0M, $1,399.1M and $932.8M agree |
| K06 | Already disclosed: weak points, 2022 to 2026 pages | $3.80M, $3.77M, $3.58M and $3.66M match in 2022 to 2025. In 2026 they don't: $3.7M and $4.4M |
| K07 | Already disclosed: 2022 to 2026 pages. **His note is on the wrong line:** our statement has this row in User fees and licences, not All other revenue | $20.4M to $31.6M agrees. The same label is also in 2019 to 2021 ($26.0M, $27.3M, $19.2M) |
| K08 | Disclosed on the 2022 page. **To add:** a sentence in About (proposal 3) | Row 5167, $95.1M. Without it the 2022 surplus is $2,102.7M, not $2,007.6M (4.7%) |
| K09 | Disclosed on the 2024 page, as a judgement. **To add:** the same sentence (proposal 3) | Row 5218, $250.3M, 21.6% of Federal support ($1,160.1M) |
| K10 | Already disclosed: pages, trend note, About | $308.6M in 2025; $78.1M in 2020 comes off grants and transfers |
| K11 | Already disclosed: 2021 page, and the trend note on the dividend says that 2021 had a deficit | −$2.2M, in 2021 only |
| K12 | Already disclosed: pages, trend notes, About | $963.6M (2021 page; 2021 budget book, PDF p. 101) |
| K13 | Already disclosed: 2022 to 2026 pages, trend notes | $287.0M, $281.0M and $156.9M agree |
| K14 | Already disclosed: pages, front page, About | $84.6M (2019 page) and $458.8M of $1,249.1M (2026 page) agree |
| K15 | **To add:** a trend note (proposal 2). The City's books do say what moved, so his "The City's files don't say what moved" is too weak | See below |
| K16 | Already disclosed: every page, About | 40% to 45%; $427.6M of $1,018.0M; $1,167.7M at 50% |
| K17 | Already disclosed: every page, About | $79.6M in 2019, $190.2M in 2026 |
| K18 | Already disclosed: 2019 and 2020 pages, About | 2.7% and 4.2% agree |
| K19 | Already disclosed: weak points on every page, and About since the deploy | Per our pages |
| K20 | Disclosed on the pages. **To add:** a weak point in About (proposal 4) | $672.1M and $342.2M (2026 budget book, PDF p. 151: 332.6 + 3.3 + 5.1 + 1.2). No row in any year has "TCHC" or "Community Housing" in it |
| K21 | Already disclosed: 2020 page, trend note | Row 10217, $78.1M |
| K22 | Already disclosed: 2019 page, trend note | $46.3M and $4.3M agree |
| K23 | **To add:** a paragraph on the 2026 page and a trend note (proposal 1) | See below |
| K24 | Already disclosed: trend note | His $280.9M and $2.0M, ours $281.0M and $2.1M: see the cause below |
| K25 | Already disclosed: trend note | Family Health $101.0M (ours $103.7M), Chronic Diseases $52.9M ($56.2M), Emergency Preparedness $2.6M ($2.8M), Community Health $158.3M ($165.4M), Substance Use $12.7M ($13.2M): same cause |
| K26 | Already disclosed: trend note | Same statement as ours; he gives no figures |
| K27 | Already disclosed: trend note | $12.2M to −$0.7M, and $9.7M to $57.0M agree |
| K28 | Already disclosed: trend note | Environment & Energy $50.2M to $16.8M (ours $42.5M to $16.8M); Facilities Management $109.3M to $150.5M (ours $73.2M to $143.1M): same cause |

**Why some of his figures differ from ours:** in K24, K25 and K28 he leaves out our Internal charges line, which holds what programs charge each other less what they recover. Worked out his way, our data gives his figures for all of them. For the City as a whole the line is almost zero, so it matters only for one program or service. Neither is wrong, but the two shouldn't be mixed.

### What the files show about the two gaps

**K23, the World Cup.** All in `output/{year}.normalized-budget.csv`, on rows with "FIFA" or "World Cup" in the service, activity or commitment item:

| $ millions | 2025 | 2026 |
|---|---:|---:|
| Budget in City Manager Services | 55.5 | 190.0 |
| Of which on rows that name it, after charges between programs cancel out | 55.5 | 187.1 |
| Those rows: direct service costs / outsourcing | 19.3 / 36.2 | 93.6 / 93.5 |
| Paid for by: Province | 30.2 | 79.8 |
| Federal government | 11.9 | 30.1 |
| No named payer (rows 683 and 686) | – | 39.7 |
| The City's reserves | 13.5 | 40.4 |

- **$190.0M or $187.1M?** The $2.9M between them is money that the TTC ($2.5M) and Parks and Recreation ($0.4M) charge to the World Cup's budget without rows of that size naming it among their own costs. Those costs are presumably in their ordinary rows. So $190.0M is the better figure for the whole, and the proposals use it. His list and this brief's first pass use $187.1M.
- It is 1.2% of 2026 expenses ($15,696.2M). Its rise, $134.5M, is 23% of the rise in all expenses ($574.6M). On $187.1M, both shares are the same.
- **It ends:** the budget notes for City Manager Services show it falling by $189.9M in 2027 (`2026.City Manager Services.backgroundfile-261682.pdf`, PDF p. 15). The $190.0M is on PDF pp. 10 and 12. PDF p. 15 says it is "fully funded from the Major Special Events Reserve and Federal and Provincial government funding".
- **The whole cost:** $380.0M over 2021 to 2027, $226.4M of it operating (2026 budget book, PDF p. 201).
- **The 2025 page:** no line needed. It is 0.4% of that year's expenses, and the trend note covers it.

**K15, City Planning.**

- **The City says what moved:** "A portion of City Planning, Transportation Services, and Engineering and Construction Services budget will move to the Development Review Division in 2025, reflective of the organizational re-alignment" (2025 budget book, PDF p. 163).
- **The detailed budget shows it in 2026.** Expenses in our statement: City Planning $67.4M to $45.0M, Development Review $9.7M to $57.0M, Engineering and Construction Services $14.6M to $5.0M. Operating positions: City Planning 547.9 to 340.9, Development Review 50 to 392.9. (His 564 to 362 and 50 to 397 are the totals with capital positions, and agree with Council's decisions.)
- **The 2026 budget book gives 2025 in the new structure** (PDF p. 264, before recoveries): City Planning $46.1M to $48.5M, Development Review $54.6M to $58.3M. So on the same footing, both rose by 5% to 7%.
- **Not known:** how much came from each of the three divisions.

### Proposals

**1. The World Cup.** On the 2026 page, under "Where the money goes", after the paragraph on the $616.4 million:

> **$190.0 million is for hosting the FIFA World Cup, and almost all of it ends after 2026.** That is 1.2% of all expenses, up from $55.5 million in 2025. The rise is 23% of the rise in the City's expenses between the two years. The budget for it is in City Manager Services, which pays other programs for their part, such as $56.3 million to the Toronto Police Service. The money comes from the province ($79.8 million), the City's reserves ($40.4 million), the federal government ($30.1 million) and sources that the labels don't name ($39.7 million). The [budget notes](https://www.toronto.ca/legdocs/mmis/2026/bu/bgrd/backgroundfile-261682.pdf) show the cost falling by $189.9 million in 2027 (PDF p. 15). The budget book puts the whole cost from 2021 to 2027 at $380.0 million, of which $226.4 million is operating (PDF p. 201).

Trend note `world-cup-2025-2026` (period, 2025-2026; lines Direct service costs and Outsourcing; codes P10 and S020):

> The 2025 and 2026 budgets include the cost of hosting the FIFA World Cup: $55.5 million in 2025 and $190.0 million in 2026, in City Manager Services. It is about 23% of the rise in the City's expenses from 2025 to 2026. It is paid for by the province, the federal government, the City's reserves and sources that the labels don't name. The City's budget notes show almost all of it ending in 2027.

**2. City Planning.** Trend note `city-planning-2026` (break, 2025-2026; codes P11, P16, P18, S026, S027 and S034):

> The 2025 budget book says that parts of City Planning, Transportation Services, and Engineering and Construction Services would move to the new Development Review division in 2025. The detailed budget shows the move in 2026 instead. City Planning's expenses fall from $67.4 million to $45.0 million, and Development Review's rise from $9.7 million to $57.0 million. The staff moved too. The 2026 budget book gives 2025 figures in the new structure, before recoveries: on that footing City Planning rises from $46.1 million to $48.5 million, and Development Review from $54.6 million to $58.3 million. The files don't say how much came from each division.

Our approved `engineering-review-2026` note agrees with this and stays as it is.

**3. K08 and K09, one addition to About's "Our estimates and judgements":**

> No document we found explains two large rows in the City's corporate accounts. One is $95.1 million in 2022, labelled only "Other Services". We count it as an expense; if it isn't one, that year's surplus is $2,102.7 million, not $2,007.6 million (2022). The other is $250.3 million in 2024, labelled only "Other Recoveries". We think that it is federal money for sheltering refugee claimants, and count it as federal support (2024).

**4. K20, a new weak point in About:**

> **Toronto Community Housing is only partly here.** The City owns it, but the detailed budgets hold only the City's payments toward it, and no row names it. Its own 2026 budget is $672.1 million, of which $342.2 million comes from the City (2026).

In 3 and 4, each year in brackets links to that year's page, as elsewhere in the About text.

**5. The reply to Alex,** for Henrik to send or change:

> Hi Alex, we've now gone through all 26 points in your caveats list. Your figures hold up against our data. Most points were already on our pages, and five are leading to additions on our side, the World Cup and City Planning above all. Thank you.
>
> Three things that may help you:
>
> - K07: that fees row is in our "User fees and licences" line, not "All other revenue".
> - K15: the City does say what moved. The 2025 budget book (PDF p. 163) says that parts of City Planning, Transportation Services, and Engineering and Construction Services move to Development Review. The 2026 book (PDF p. 264) gives 2025 on the new basis: City Planning goes from $46.1M to $48.5M.
> - K24, K25 and K28: your figures leave out our "Internal charges" line and our trend notes include it, so they differ a little, or a lot for Facilities Management in 2019 ($109.3M and $73.2M).

### Decisions still needed from Henrik

None: proposals 1 to 4 were approved as written. All were recommended. K20 is the least needed of them: it changes no figure, but it answers a question that readers are likely to ask.

### What the skill should learn

- Look for one-time items in a year: an event or program whose cost the budget notes show ending the next year. If it is over 1% of expenses, the page says so.
- When a program's amount jumps, look in the budget book of the year before for a note on a planned move, and in the next book for the earlier year in the new structure.

## Review

_(only if Henrik asks for one)_
