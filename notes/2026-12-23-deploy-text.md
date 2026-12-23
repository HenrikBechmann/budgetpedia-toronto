# Text for the dashboard's deploy

Approved by Henrik, 2026-12-23: item 2 first, then "all approved as recommended" for every other item, including item 4's optional sentence. Nothing here is on the site yet. [cbrief-044](../sessions/cbrief-044-deploy-text.md) applies items 2 to 8, 10 and 11. Items 1 and 9 go out with the deploy itself. ⚑ marks what needed a decision.

## Front page (`web/public/index.html`)

**1. Date.** "Last updated {the deploy date}." Agreed.

**2. What's next.** Approved by Henrik 2026-12-23, with "dashboard" linked to `/dashboard/`:

> The dashboard is here: each year's approved budget by program, by inputs, by org units and by functions, with staffing measures, two years side by side, and trends from 2019 to 2026. Next: all eight years in one table to download, for your own analysis.

**3. ⚑ A warning that is out of date.** Under "Before you use the figures", the page says: "**Don't compare the years line by line yet.** The City's categories change from year to year, and we haven't finished matching them." The dashboard now does compare years, and follows programs, services, categories and sub-categories by code. Proposed:

> **Compare years with care.** The City renames and reorganizes its programs and categories. The dashboard follows them across their renames, and has notes on changes that make years hard to compare.

**4. Others working with these figures.** A new section, before "Check our work". The first sentence is agreed (2026-12-22):

> Alex Freeman built [an independent analysis](https://freems88.github.io/budgetpedia-toronto-analysis/) on these figures, and his list of points for readers helped us review ours. His work is [on GitHub](https://github.com/Freems88/budgetpedia-toronto-analysis).

⚑ Last sentence, approved, because a link can look like an endorsement: "We haven't checked the figures on his page."

**5. ⚑ Licences and credit.** A new section, last on the page. It shortens the README's section of the same name:

> **The City's data.** Contains information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/). This covers the City's detailed budgets. The City has not reviewed or endorsed this project.
>
> **Statistics Canada's data.** The price index is adapted from Statistics Canada, [Table 18-10-0005-01](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000501), Consumer Price Index, annual average, released January 19, 2026. This does not constitute an endorsement by Statistics Canada of this product.
>
> **Our work.** Copyright 2026 Henrik Bechmann, Budgetpedia. What we wrote or added, including our changes to the City's figures, is under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). You can reuse and adapt it, including commercially. Credit "Budgetpedia (Henrik Bechmann)", link to the licence, and say if you made changes. If you reuse the City's data, include the City's notice above too. The code is under the MIT licence.

The last sentence was added after the joint review (approved, Henrik, 2026-12-23; cbrief-047, item 2).

## About text (`web/dashboard/src/about.md`)

**6. Others working with these figures.** The same words as item 4, before "Who made this".

**7. ⚑ Licences and credit.** The same words as item 5, last in the drawer, except that the Statistics Canada paragraph also covers the population:

> **Statistics Canada's data.** The price index and population are adapted from Statistics Canada, [Table 18-10-0005-01](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000501), Consumer Price Index, annual average, released January 19, 2026, and [Table 17-10-0155-01](https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710015501), Population estimates, July 1, by census subdivision, released January 14, 2026. This does not constitute an endorsement by Statistics Canada of this product.

**8. ⚑ A weak point the drawer leaves out.** Every year's page has this one, but the drawer doesn't, and it is a sixth of the 2026 surplus. Proposed, under "Weak points", after "Our estimates and judgements":

> **Some reserves work like ordinary costs.** Some of the money put into reserves is for things like insurance, vehicles and sick leave: $154.7 million in 2019 and $209.7 million in 2026. We count it as money moved inside the City. Counted as an expense, it would lower the 2026 surplus from $1,249.1 million to $1,039.5 million ([2019](https://github.com/HenrikBechmann/budgetpedia-toronto/blob/main/docs/2019-budget-restated.md), [2026](https://github.com/HenrikBechmann/budgetpedia-toronto/blob/main/docs/2026-budget-restated.md)).

## README

**9. ⚑ Status.** It ends: "There is no combined dataset, and the restated years shouldn't be compared line by line." Proposed: "The [dashboard](https://budgetpedia.ca/dashboard/) follows programs, services and categories across the years. There is no single table of all eight years yet."

**10. ⚑ The dashboard's code.** The licence table puts only `scripts/` and `ai-scripts/` under MIT, so the dashboard's code falls under CC BY, which isn't meant for software. Proposed: add `web/dashboard/` to the MIT row, except its data files in `public/data/`, which stay as they are.

## Notices for the libraries

**11.** The dashboard's script file includes React, Vega and other open-source libraries. The built file has no licence or copyright notices in it. The lock file lists 91 packages under MIT, BSD, ISC and similar licences, not all of which end up in the built file. Most of these licences ask that their notices go with copies. Proposed: publish a `third-party-licences.txt` beside the dashboard, made from the packages' own licence files, and link it at the end of item 7: "The dashboard uses open-source libraries: [their licences](third-party-licences.txt)."

## What doesn't change

The published spreadsheets. Each year's next revision carries the notice, in `scripts/product_notes.py` (agreed 2026-12-22).

## Sources

- City of Toronto, Open Government Licence – Toronto, version 1.0, read 2026-12-23. Where the City gives no other statement, it requires: "Contains information licensed under the Open Government Licence – Toronto."
- Statistics Canada Open Licence, page dated 2025-07-10, read 2026-12-23. For adapted data it requires: "Adapted from Statistics Canada, name of product, reference date. This does not constitute an endorsement by Statistics Canada of this product."
- Table names and release dates: this repository's README.
