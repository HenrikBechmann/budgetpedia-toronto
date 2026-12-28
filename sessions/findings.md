# Findings register

One row for each finding of the audit in [pbrief-021](pbrief-021-audit-of-the-work-so-far.md). The method is in [README.md](README.md#disposing-of-findings), and the evidence is in the brief's Report. Rows are never deleted or renumbered.

**Stage:** logged, confirmed, decided, done, closed.
**Outcome:** fix, disclose, accept, defer, or not a problem.

| ID | Rank | Finding, in one line | Size | Cause | Stage | Outcome, and why | Decided | Brief | Checked by |
|---|---|---|---|---|---|---|---|---|---|
| A-01 | Medium | In `mappings/codes.categories.csv` and `codes.sub-categories.csv`, the status has a comma and no quotes, so every row has one more field than the header | 108 rows, no amounts | | decided | Fix: put the status in quotes in both files | Henrik, 2026-12-28 | | |
| A-02 | Low | Staffing: some recoveries from capital are in neither pay nor support, and the dashboard's About doesn't say so | $7.9 to $9.5 million a year, 2019 to 2025, in six programs | | decided | Disclose: a sentence in the dashboard's About, and a note beside the six programs | Henrik, 2026-12-28 | | |
| A-03 | Low | The 2019 page and spreadsheet say that we haven't checked which rows hold the Community Housing subsidy, but the 2019 budget book says it is in Shelter, Support & Housing Administration (PDF p. 222), and the amounts agree. The data problems note doesn't mention it for any year | $243.4 million to place; no figure changes | | decided | Fix: the 2019 page and the data problems note now, the 2019 spreadsheet at its next revision | Henrik, 2026-12-28 | | |
