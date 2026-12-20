---
title: A reusable tool that checks a yearly page's quotes, figures and links
status: done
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

_(2026-12-20. Finished: the tool, its line in `ai-scripts/README.md` and the skill edits.)_

- **Model and usage:** Opus 5.5, no subagents. `session_usage.py this` at the start: 3 replies, output 954. Just before writing this: 28 replies, new input 4,055, cache written 263,521, cache read 2,672,453, output 55,921, working time 15 min. The context was summarized once, after the first run on 2022. Every result below is from the finished script, run after that.

- **Built:** `ai-scripts/check_page.py`, and its line in `ai-scripts/README.md`. It's 717 lines, which is longer than "small" suggests. Most of that goes to working out which document a citation means, and which amount belongs to a row number. Two options were added: `--page FILE` checks a changed copy, which the break tests need, and `--web` requests the web addresses. The text of the PDFs is kept in the computer's temporary folder. The first run on a year takes about 25 seconds, and later ones a few seconds.

- **Check results:**

  **All five pages,** with `--web`. No mistake was found on any page.

  | Page | Passed | Failed | Not checked | Figures not checked |
  |---|---:|---:|---:|---|
  | 2022 | 497 | 0 | 389 | 360 of 565 (64%) |
  | 2023 | 509 | 1 | 385 | 353 of 563 (63%) |
  | 2024 | 474 | 0 | 401 | 373 of 563 (66%) |
  | 2025 | 374 | 0 | 320 | 294 of 446 (66%) |
  | 2026 | 338 | 0 | 286 | 263 of 383 (69%) |

  - **About 65% of the figures aren't checked** (1,643 of 2,520). Most are parts of a group ("shelter rentals 89.7"), differences, shares and "what if" figures. The page doesn't say which rows they come from, so the tool can't know.
  - **The one failure is a false alarm.** 2023, line 353: the forecast's "$37.2 million of debt servicing from five development charge funds" is a sum. The fund lines on PDF p. 1 are 20,208 + 5,987 + 633 + 9,419 + 987 = 37,234, in thousands. The tool can't tell a sum from a wrong figure, so it reports it.
  - **Earlier versions reported 33 other failures,** 17 on 2022 and 16 on the other years. All were the tool's mistakes, and the rules were corrected: wrong units in a table column, sums and differences, a citation tied to the wrong document, a sheet name taken for a label, and tables that are pictures. For those, three figures were confirmed on the page images of the 2025 Briefing Note 9 (pp. 2 and 3): 2,145.3, 14,378.5 and 47,732.5. The two figures that the 2025 page reads from a chart (line 258) fit the chart on PDF p. 64.
  - **Where part of a cited page is a picture, a figure that isn't in its text is "not checked", not "failed".** That also softens real mistakes there. About a quarter of the pages in the 2022 and 2026 budget books have such a picture.
  - **Web addresses:** 133 of 139 answered. The other 6 refuse automated requests (reply 403), so they're "not checked": all are council agenda items. A changed address was reported as failed.

  **Break tests,** one change at a time on scratch copies of the 2022 and 2025 pages. The test confirmed each time that only the intended line had changed. All 14 were caught, on the right line:

  | Change | 2022 | 2025 |
  |---|---|---|
  | A word in a quote | line 46 | line 150 |
  | A PDF page number | line 118 | line 171 |
  | A row number | line 96 | line 90 |
  | A row's amount | line 98 | line 100 |
  | A City label | line 106 | line 144 |
  | A figure in the main table | line 153 | line 116 |
  | A link to a heading | line 54 | line 51 |

  The first try missed three of them: both row numbers and one row's amount. The wrong row in 2022 had passed because it was in the same program. The tool now ties a row number to the amount in its sentence.

  **80 more changes, picked at random** from claims that had passed on the same two pages: 69 failed, 10 were listed as not checked, and 1 still passed. The one that passed was a range made one row longer, where the extra row is zero. This set helped find two other holes, so it isn't an independent test.

  **What it doesn't catch:** 20 figures listed as not checked were changed, 10 on each page. All 20 were still listed, with the new figure, and none had passed.

- **What the brief got wrong:** nothing that changed the work. "Keep it small" and the number of checks pull against each other.

- **Left out, and why:**
  - **Figures made up of rows that the page doesn't name.** The tool would have to repeat each year's grouping, which is the reviewer's work.
  - **A City label in ordinary quotation marks** is only checked as one when the sentence calls it a label. If it's misspelled elsewhere, it's listed as a quote that wasn't checked.
  - **A PDF pass shows that the figure is on the cited page,** not that it's the right one there. The script's opening notes say so.

- **Decisions still needed from Henrik:** none.

- **What the skill should learn:** these edits are made in `.claude/skills/prepare-budget-year/SKILL.md`, after pbrief-006 had finished. All are in step 8 except the last.
  1. A new paragraph after the one that starts "After writing the page, check every figure":
     > Start with `.venv/bin/python ai-scripts/check_page.py {year}`, when the page is written and again after every change to it. It lists what failed and what it couldn't check. About two thirds of the figures are on the second list. Check those by other means, and don't count them as checked. A figure that failed may be a sum of several amounts on the cited page.
  2. A new paragraph after the one that starts "When the check fails":
     > Before trusting a break test, check that the break was made. Before trusting "the rebuild is identical", delete the scratch output first and check that the rebuild ran.
  3. A new paragraph after the one that starts "When a note cites a page for an amount":
     > A report that recommends something doesn't show that it happened. Say who proposed it, unless a later document confirms it.
  4. Under "Not covered yet", the line removed is "A reusable page check in `ai-scripts/`. Each year's check has been written from scratch."

  One more lesson came from this work. It isn't in the brief, so it's only a suggestion: **a table in a PDF may be a picture.** Searching the text won't find its figures, so look at the page image before saying that a figure isn't there.

## Review

_(fresh session, Claude Opus 5.5, 2026-12-20)_

**Result:** the tool works, the Report's numbers are right, and the skill edits are in place. I found no mistake on any of the five pages. But a pass covers less than the tool's notes say, and some page references are left off both of its lists. One fix is needed for the 2021 page: the tool can't find the 2021 budget book. Follow-ups 1 to 4 are best made before [cbrief-024](cbrief-024-restate-2021.md) uses the tool. I fixed nothing.

- **Tool run again, with the reviewer's own break tests:**
  - **All five pages again,** with `--web`, reading every PDF afresh: every count matches the Report's table. So do the 1,643 of 2,520 figures not checked, and the six addresses that refuse automated requests.
  - **The one failure is a false alarm,** as the Report says. The five fund lines on PDF p. 1 add up to 37,234.
  - **The brief's seven break tests,** on the three pages the builder didn't use (2023, 2024 and 2026): all 21 caught, on the right line.
  - **Every claim that passed, broken one at a time,** on all five pages:

    | Change | Tried | Failed | Not checked | Still passed |
    |---|---:|---:|---:|---:|
    | A digit in a figure, or two digits swapped | 2,587 | 1,748 | 780 | 59 |
    | A label in code style, misspelled | 267 | 249 | 18 | 0 |
    | A letter in a quote with a page cited | 123 | 117 | 6 | 0 |

    Of the 59, 33 are table totals inside the rounding allowance. The other 26 match another number on the cited page, which the script's opening notes warn about.
  - **Scope:** the commit changed only the files that the brief names. The skill edits and the line in `ai-scripts/README.md` are as the Report gives them.
  - **Sources lists:** I compared each PDF's address with the file named beside it. All 77 agree. The tool doesn't compare them.

- **Anything it passes that it shouldn't:** yes. Only the weakness in the 59 above is disclosed. "Silent" means that the output stayed the same after the change.

  | Change | Silent | Why |
  |---|---|---|
  | A cited page number in the text, one higher | 96 of 343 | Mostly, no figure or quote is tied to the citation, so nothing is tested. The citation isn't listed as "not checked" either. Example: 2022, line 164, "PDF p. 101" |
  | A wrong label beside a right row number and amount | 59 of 59 | The amount alone is enough to pass. The brief asked for the amount, label or program to match |
  | A wrong program beside a right row number and amount | 48 of 48 | The same |
  | "million" changed to "thousand", for figures found in a PDF | 111 of 121 | When the PDF's number has no unit, every scale is tried |
  | "million" changed to "billion", for the same figures | 83 of 121 | The same |
  | A minus sign removed in a table | 16 of 122 | Statement lines, label totals and PDF figures are compared without their signs. Example: 2022, line 252, contributions from reserves |
  | The minus sign removed from the surplus under "About the signs" | 3 of 3 (2022 to 2024) | The same |

  - **A failure can be hidden.** When one check fails a figure and another passes it, the tool reports a pass (`run`, line 686). On the pages as they are, this hides nothing. It hid 7 of the 16 minus signs. In a scratch copy that reports the failure, those 7 were caught, and the results for all five pages stayed the same.
  - **A few rows passed on the program's name alone.** The amount is in another sentence, so a wrong row number in the same program passes. Example: 2023, line 526, row 20062.

- **Problems and follow-ups:** nothing here changes a figure on a page, so there's nothing near the 1% line of rule 8. I didn't check the 1,643 figures that the tool leaves unchecked. Each yearly page has had its own review.
  1. **Find the budget books for 2019 to 2021.** The tool looks for `Budget-Summary` in the file name, and those three are named `…udget-Public-Book.pdf`, in capitals or small letters. The program notes also have `Public-Book` in their names, so match `[Bb]udget-[Pp]ublic-[Bb]ook\.pdf`, in both `DOCUMENTS` and `KINDS`. To see the effect, I hid the 2022 book from a scratch copy: 25 passes became "not checked", and nothing failed. The name "staff report" also fits two 2021 files, so a citation of it may be listed as unclear if the Sources list has both.
  2. **Report a failure even when another check passes** (line 686). This is a one-line change, tested as above.
  3. **List every citation that had nothing tested against it as "not checked".** This matters most, because readers of the list will take it as complete.
  4. **Fail a row when a label or program tied to it doesn't match,** even if the amount does. If the tool can't tell which row the label belongs to, list it.
  5. **Compare signs** where the page gives a minus sign, or the statement's amount is negative in a table that shows signs.
  6. **Units on PDF figures:** use the scale of the cited table, if the tool can tell. Otherwise say in the result that the unit wasn't checked.
  7. **Smaller:** fail a misspelled label that contains `/` or `(`. List rows that passed on the program's name alone. Compare each address in Sources with its file name.
  8. **Until 3 to 6 are done,** say in the script's opening notes and in step 8 of the skill that a pass doesn't cover signs, units, or the label and program beside a row, and that page references with no figure or quote aren't listed.

  **For the skill:** test a checking tool by breaking every claim it passes, not a sample. Include other kinds of mistakes, such as a wrong unit, sign or name beside a right number. Then look for claims that are on neither list.

- **Model and usage:** Opus 5.5, no subagents. The context was summarized once, after the tests and before this was written. The confirming tests were run after that.

## Follow-ups

_(planner session, Claude Opus 5.5, 2026-12-20)_

Follow-ups 1 to 4 and 8 are made, before cbrief-024 uses the tool. No separate session has reviewed these changes.

- **1, the budget books for 2019 to 2021:** found, one for each year. The tool also tells the program notes named `Public-Book` from the book, and the staff report from its appendices.
- **2, hidden failures:** a figure that one check fails is now reported as failed.
- **3, page references:** each one is now counted. It is listed as not checked if nothing was tested against it, or against one of its pages. Of 342 on the five pages, 118 are listed.
- **4, labels and programs beside a row:** a wrong one fails, even when the amount is right. In a table, or where another row in the sentence has that program, it is listed instead.
- **8, the limits:** they are in the script's opening notes and in step 8 of the skill, with the lesson on testing a checking tool.

**The five pages again:** the same results as before, with two differences. The 2023 false alarm is still the only failure. One 2024 table row (5216, the CreateTO dividend) is now listed and not passed. The web addresses weren't requested again, because that part didn't change.

**Break tests,** each claim broken once on all five pages. "Missed" means no failure, and nothing new on the list:

| Change | Tried | Missed before | Missed now |
|---|---:|---:|---:|
| A label replaced with another real label, in a line with a row number | 113 | 103 | 35 |
| A program replaced with another program, in a line with a row number | 93 | 84 | 24 |
| A page number one higher | 343 | 105 | 5 |

Of the page numbers, 98 more gave no failure but were already on the new "not checked" list. The 5 missed had a matching figure on the next page too.

**Not made:** 5 (signs), 6 (units) and 7 (smaller points). Do them if a mistake of that kind turns up on a page.
