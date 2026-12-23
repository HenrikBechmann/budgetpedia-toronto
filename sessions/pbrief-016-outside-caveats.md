---
title: Answer every point in Alex Freeman's list of caveats
status: waiting (on the dashboard's deploy)
written: 2026-12-23
depends_on: the dashboard's deploy; Henrik's decisions on notes/2026-12-23-deploy-text.md (item 8 covers K19)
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
| K19 | Reserves that work like costs | Weak points on every page, with the effect on the surplus | Proposed for the deploy | Disclosed; settled if Henrik approves the About line |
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

_(Henrik's decision on each proposal, with the date)_

## Report

- **Model and usage:**
- **Produced:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(only if Henrik asks for one)_
