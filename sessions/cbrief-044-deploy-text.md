---
title: The approved text and notices for the dashboard's deploy
status: waiting (part 1 done 2026-12-23, commit 4be6f70; part 2, the build, waits for the Workboxes clear and the fixes from Henrik's own look at the dashboard)
written: 2026-12-23
written_at: 5303c96
depends_on: notes/2026-12-23-deploy-text.md (approved 2026-12-23)
---

# cbrief-044: The deploy's text and notices

## Brief

**Goal:** the front page, the About text and the README's licence table carry the approved words, the dashboard has a file with its libraries' licences, and the built copy is ready to review and deploy.

**Inputs:** `notes/2026-12-23-deploy-text.md` has the exact words, by item number. Use them as they are.

**Approval:** Henrik approved every item on 2026-12-23: item 2 first, then "all approved as recommended" for the rest, including item 4's optional sentence.

**Part 1, editing.** It needs no build or browser, so it can run during a Workboxes hold.

| Item | File | Change |
|---|---|---|
| 2 | `web/public/index.html` | Replace the text under "What's next". Link "dashboard" to `/dashboard/` |
| 3 | `web/public/index.html` | Replace the "Don't compare the years line by line yet" point |
| 4 | `web/public/index.html` | New section, "Others working with these figures", before "Check our work", with the sentence "We haven't checked the figures on his page." |
| 5 | `web/public/index.html` | New section, "Licences and credit", last on the page |
| 6 | `web/dashboard/src/about.md` | The same words as item 4, before "Who made this" |
| 7, 11 | `web/dashboard/src/about.md` | "Licences and credit", last, with the population table, ending with the link to `third-party-licences.txt` |
| 8 | `web/dashboard/src/about.md` | The weak point about reserves, after "Our estimates and judgements" |
| 10 | `README.md` | Licence table: `web/dashboard/` joins the MIT row, except its data files in `public/data/` |
| 11 | new `scripts/export_licences.py`, new `web/dashboard/public/third-party-licences.txt` | See below |

- Don't touch what's between the "chart: written by scripts/export_chart.py" and "end of chart" comments in `index.html`.
- `About.tsx` understands only `## ` headings, paragraphs, `- ` lists, bold, italics and links. The approved words need nothing more. Its links are relative to `/dashboard/`, so `third-party-licences.txt` needs no path.
- **The licences script** reads `web/dashboard/package-lock.json` for the packages that aren't development-only or optional (91 on 2026-12-23), and copies each one's name, version, licence name and own licence file from `node_modules`. It adds no dependency. Listing all 91 is fine, though some don't end up in the built file: say so in the first lines. If a package has no licence file, print its name, and list it in the text with the licence its `package.json` gives. Don't write a licence text for it.
- Add the script to CLAUDE.md's tools list and to the README if it lists scripts.

**Part 2, building.** It waits for the Workboxes planner's "clear" and for the fixes from Henrik's own look at the dashboard. Ask the planner session first.

- Commit part 1 before building, so that the version line shows a clean commit.
- `npm run build` in `web/dashboard/`. Then open the front page and the About drawer in a browser, at desktop and phone widths, and follow every new link.

**Not in this brief, because they go out with the deploy itself:**

- Item 1, the front page's "Last updated" date.
- Item 9, the README's status. It links to budgetpedia.ca/dashboard/, which doesn't exist until the deploy, and the README is public as soon as it's pushed.

**Checks:**

- Each approved passage appears word for word in its file. Compare by script, ignoring only the markup.
- "Don't compare the years line by line yet" is gone from `index.html`.
- $154.7 million and $209.7 million (item 8) agree with the "Weak points" of the 2019 and 2026 pages, and $1,249.1 million less $209.7 million gives the $1,039.5 million quoted, allowing for rounding.
- The number of packages in the licences file equals the number in the lock file by the rule above, and the packages without a licence file are named in the Report.
- `web/dashboard/public/data/`, `output/` and `mappings/` are unchanged.
- After the build: `web/public/dashboard/third-party-licences.txt` is there and opens from the About drawer.

**Out of scope:** deploying; other wording; the published spreadsheets, whose next revisions carry the notice; the restated pages in `docs/`.

**Done when:** part 1 is committed with its checks passing, the built copy comes from that commit or a later one, and the Report has the results. Then one fresh review covers cbrief-042, cbrief-043 and this brief.

## Report

**Part 1 only, run 2026-12-23. Commit 4be6f70. Part 2, the build, hasn't started. Nothing is deployed.**

- **Model and usage:** Claude Opus 5.6 (Claude Code). No `/usage` reading was taken, because part 1 is small.
- **Built:**
  - `web/public/index.html`: items 2, 3, 4 and 5. Links to other sites open in a new tab, like the page's other ones. The link to `/dashboard/` opens in the same tab, like the one at the top of the page.
  - `web/dashboard/src/about.md`: items 6, 7, 8 and 11's link. The link is a paragraph of its own, last in the drawer.
  - `README.md`: item 10. The MIT row now reads "The code in `scripts/`, `ai-scripts/` and `web/dashboard/`, except the dashboard's data files in `web/dashboard/public/data/`".
  - `scripts/export_licences.py` and the file it writes, `web/dashboard/public/third-party-licences.txt` (128 KB). The script stops if an installed package is missing or its version differs from the lock file's. The file has no date, so running the script again changes nothing unless the packages change.
  - `CLAUDE.md`: the script is in the tools list. The README names folders, not single scripts, so it needed no line.
- **Check results:** all pass for part 1.
  - Each approved passage is word for word in its file, with its links, compared by a script other than the one that made the edits. The one difference from the note is the link on "dashboard" in item 2, as approved.
  - "Don't compare the years line by line yet" is gone from `index.html`. The part between the chart comments is unchanged.
  - Item 8: $154.7 million and $209.7 million are in the "Weak points" of the 2019 and 2026 pages. The rows flagged `operating set-aside` in `output/` add up to $154,726,280.60 (290 rows) and $209,652,909.28 (183 rows). The 2026 surplus, $1,249,120,858.94, less the second is $1,039,467,949.66, which rounds to the $1,039.5 million quoted. Subtracting the rounded figures gives 1,039.4.
  - Licences: 91 packages in the file and 91 in the lock file, with the same names, versions and licences. **No package is without a licence file.** There are 93 licence files, because `tslib` is there in two versions (2.9.1 and 2.8.1), each with a separate copyright notice, which is included. Every licence file's text is in the file whole.
  - `web/dashboard/public/data/`, `output/` and `mappings/` are unchanged.
- **What the brief got wrong:** nothing.
- **Left out, and why:**
  - Part 2: the build, the look in a browser at both widths, following the new links, and the check that `third-party-licences.txt` opens from the drawer. It waits for the Workboxes clear and for the fixes from Henrik's own look at the dashboard. The new links haven't been opened.
  - Items 1 and 9, which go out with the deploy.
- **Decisions still needed from Henrik:** none are needed for part 2. Two things to know:
  - The first lines of `third-party-licences.txt` are new public words, written from the brief: "The dashboard is built with the 91 packages listed here. Some of them don't end up in the file that your browser loads. Each package's name, version and licence is followed by the text of its own licence file."
  - Items 5 and 7 say that "what we wrote or added" is under CC BY 4.0, while the README puts the code under MIT. The approved words were used as they are. Recommendation: leave them, because the README's table has the detail.
- **What the skill should learn:** nothing for `prepare-budget-year`. In general, copy approved words from the approved note by script, then check them with a second script.

## Review

_(added by a fresh session)_
