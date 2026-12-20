---
title: A reusable tool that checks a yearly page's quotes, figures and links
status: queued
written: 2026-12-20
written_at: 30e03b5
depends_on: none
---

# cbrief-023: A reusable page-check tool

## Brief

**Goal:** one command that checks a page such as `docs/2022-budget-restated.md` against our data and the City's PDFs, and lists everything it couldn't check. This has been written from scratch for each year. Run this brief before the 2021 page is written, but not while pbrief-006 is running, because Part 2 edits the skill that it follows.

**Approval:** Henrik asked for this brief on 2026-12-20. It uses no new mappings.

**Inputs**
- The five pages in `docs/`, 2022 to 2026.
- `output/`, `working/` and `mappings/`.
- The PDFs in `data/`, read with `ai-scripts/pdf_text.js`.
- Step 8 of `.claude/skills/prepare-budget-year/SKILL.md`, which says what a page check must cover.

### Part 1: the tool

`ai-scripts/check_page.py`, run as `.venv/bin/python ai-scripts/check_page.py 2022`. Like the other tools there, it only reads the project's files and prints results. It can keep the text of PDFs in a temporary folder, because reading them is slow.

It checks:

1. **Quotes.** Each quote with a citation is on the exact PDF page cited, word for word. Ignore only differences in spacing, line breaks and the style of quotation marks. If the quote is on another page, say which.
2. **Rows.** Where the page gives a row number with an amount, label or program, they match that row in `working/`.
3. **Labels.** Each City label in code style exists in that year's file, or in the year the sentence names. Rule codes, such as C17 or J04, exist in `mappings/`.
4. **Statement figures.** The figures in the main tables match `output/{year}.statement.csv`, at the precision shown. Tables whose parts should add up do.
5. **PDF figures.** Each figure with a citation is on the page cited. Allow for units: the page may say $ millions where the book has thousands.
6. **Links.** Files in the repository exist, and headings linked to within the page exist. Don't test web addresses unless an option asks for it.

**Every claim gets one of three results:** passed, failed or not checked. End with the count of each, and list every failure and every unchecked figure and quote with its line number. A figure that happens to equal some number in `output/` hasn't been checked. Report it as "not checked" unless the tool knows which number it should be.

**Keep it small.** Take what it can from the page as written, and don't add markup to the pages. If it needs a table that links document names to files ("Briefing Note 5", "budget book"), keep the table at the top of the script. A name that isn't in the table gives "not checked", not an error. If a check in the list turns out to need much more code than the others, leave it out and say so.

### Part 2: the skill and the tools list

- Add a line for the tool to `ai-scripts/README.md`.
- In step 8 of the skill, say when to run it, and that its "not checked" list still has to be checked by other means. Remove the line about it under "Not covered yet".
- Add three lessons to the skill, each where it belongs, as briefly as the text around it. They come from cbrief-022:
  - A report that recommends something doesn't show that it happened. Say who proposed it, unless a later document confirms it.
  - Before trusting a break test, check that the break was made.
  - Before trusting "the rebuild is identical", check that the rebuild ran. Delete the scratch output first.

**Checks**
- **Run it on all five pages.** Report the three counts for each. For every failure, find out whether the page or the tool is wrong. In 2022 the check was wrong more often than the page.
- **Break tests, on scratch copies of two pages from different years.** Make one change at a time, confirm that it was made, and confirm that the tool reports that line as failed:
  - one word in a quote
  - a PDF page number
  - a row number
  - a row's amount
  - a City label
  - a figure in the main table
  - a link to a heading
- **What it doesn't catch.** Change one figure that the tool lists as not checked, and confirm that it's still listed.
- After everything, `git status` shows changes only in the files this brief names.

**Out of scope**
- Changing the pages, `mappings/`, `output/`, `data/` or `scripts/`. If the tool finds a mistake on a page, put it in the Report with the line number and the evidence.
- The spreadsheets. `scripts/export_products.py` has its own checks.
- Replacing the reviewer's own work. Reviewers still recompute totals with their own code, because a shared script can share a mistake.

**Usage:** run `.venv/bin/python ai-scripts/session_usage.py this` at the start and end. This should be a small job. If it grows past about 45 replies, stop, report what works, and say what's left.

**Done when**
- `ai-scripts/check_page.py` runs on all five pages without stopping on an error.
- All the break tests are caught, or the Report says which ones aren't and why.
- The Report has the counts for each page, each failure with its cause, and the share of figures that the tool can't check.
- The skill has the three lessons and the new instruction, and `ai-scripts/README.md` lists the tool.

## Report

- **Model and usage:**
- **Built:**
- **Check results:**
- **What the brief got wrong:**
- **Left out, and why:**
- **Decisions still needed from Henrik:**
- **What the skill should learn:**

## Review

_(added by a fresh session)_

- **Tool run again, with the reviewer's own break tests:**
- **Anything it passes that it shouldn't:**
- **Problems and follow-ups:**
