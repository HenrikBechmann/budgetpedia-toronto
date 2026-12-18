# Handoff: Toronto budget project (Budgetpedia)
From a claude.ai chat, Dec 17-18, 2026

## Who
Henrik Bechmann, project lead of Budgetpedia. Knows how to
interpret Toronto's budget data. Uses Claude Code in VS Code.

## Goals
1. Teach Claude a reusable skill to clean, process and compare the
   City of Toronto's open data annual budget spreadsheets over years.
2. Then build a dashboard giving people dynamic access to the data:
   about 10 years, roughly 20,000 rows (unclear if per year or total).
3. Long term: integrate with workboxes-dev (notes in workboxes-notes,
   sessions in workboxes_sessions).

## Main challenge: continuity across years
Types of break: renames, merges, splits, transfers between programs,
accounting or presentation changes.
Henrik says Budgetpedia's past treatment "varied".

Proposed by Claude, not yet tested on data:
- Keep the original figures untouched.
- Record each continuity decision in a separate mapping table, with
  reason and source.
- Offer "as published" and "adjusted for comparison" views.
- Don't allocate splits by percentage unless labelled an estimate.
- Output one consistent table for all years, each row traceable to
  its source file.
- Scripts do the arithmetic and reconcile totals to the originals.

## Workflow (Henrik agreed)
1. Planner: compares structures, proposes mappings with reasons.
2. Henrik: approves or corrects mappings BEFORE any coding. A wrong
   mapping can still reconcile perfectly.
3. Coder: writes the clean, map and combine scripts.
4. Reviewer: starts fresh with only the originals, approved mappings
   and output. Recomputes totals; checks for dropped rows, double
   counting and unexplained jumps.

Model: Opus 5.5 for the hard parts. Try Sonnet 5.5 for routine years
once its results match a year already checked.

## Dashboard ideas (Claude's suggestions)
Drill-down by program > service > activity; 10-year trends, with
inflation and population adjustment; year-to-year comparison; search
and export; visible notes where programs were restructured.
Charts: lines, ranked bars, waterfall, treemap, Sankey, small multiples.

## Current state
- Local project folder exists, with a notes repository, sessions for
  planning and coding briefs (reviews noted with the coding briefs),
  and some data already collected.
- Claude in the chat has NOT seen the folder or any data.
- Not on GitHub yet. Henrik has a GitHub account. Plan: private repo,
  after checking for nested git repos, large files and secrets.
- Folder name may have a typo: "bugetpedia-toronto".

## Open questions
- One repo or several?
- Dashboard audience: general public, or journalists, councillors'
  staff and researchers?
- Any program or category mappings left from the original Budgetpedia?

## Next steps
1. Take a light look at the notes and file names. No deep read of the
   data and no heavy token use yet.
2. Set up GitHub, waiting for Henrik's OK before commit or push.
3. Pick two years that are awkward to compare, get Henrik's cleanup
   notes and a sample of the result he wants, then start planning.
