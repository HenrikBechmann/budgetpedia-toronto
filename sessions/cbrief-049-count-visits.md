---
title: Count visits to the site with GoatCounter, without cookies
status: waiting (deployed 2026-12-23; on Henrik seeing one visit for each page in GoatCounter)
written: 2026-12-23
written_at: b295f05
depends_on: none
---

# cbrief-049: Count visits to the site with GoatCounter, without cookies

## Brief

**Goal:** Henrik can see how many visits budgetpedia.ca and its dashboard get, and which sites they come from. Readers are told what is counted. Nothing they select in the dashboard is sent.

**Why:** Firebase shows only how much data the site sends out, and our pages have no tracking code (Henrik asked on 2026-12-23, and chose GoatCounter over Firebase's request logs). Visits before this is live can't be counted afterwards.

**Inputs:** `web/public/index.html`, `web/dashboard/index.html`, `web/dashboard/src/about.md`, `web/firebase.json`. GoatCounter's documentation, read on 2026-12-23: [privacy policy](https://www.goatcounter.com/help/privacy), [terms](https://www.goatcounter.com/help/terms), [sessions](https://www.goatcounter.com/help/sessions), [tracking pixel](https://www.goatcounter.com/help/pixel) (the request's parameters), and its script, <https://gc.zgo.at/count.js>.

**Approval:** Henrik, 2026-12-23: "all approved as written, go ahead and build". That covers the text and choices A to C as recommended, not the deploy. Later the same day Henrik opened the account: `budgetpedia`.

### What GoatCounter does, from its documentation

- It uses no cookies, and stores nothing in the reader's browser.
- It stores totals by day or hour, not a row for each visit. A setting that keeps each page view is off by default. Leave it off.
- It counts a visit once for each page. To do that, it keeps the reader's IP address and browser name in memory for up to 8 hours. It doesn't store them.
- The hosted service is free for "reasonable public usage", and is run by one person in Ireland, with servers in Finland and Germany. If it closes, we lose the counts but the site isn't affected.

### Why we send our own request instead of using its script

GoatCounter's usual script doesn't suit the dashboard:

- **It sends the reader's selections.** They are in the dashboard's address, and the script sends the address's query in two places: in the page's path and as a separate parameter (`q`). A setting changes the path, but no setting removes `q`.
- **Each selection would be listed as a separate page.**
- **It is someone else's code running on our pages,** and can change without notice.

GoatCounter's documentation says that building your own is safe, and that the request's parameters are stable. So we write about 20 lines of our own.

### What to build

1. **One small script,** `web/public/visits.js`, used by both pages. When the page is first visible, it sends one request to `https://CODE.goatcounter.com/count` with only these:

   | Parameter | Value |
   |---|---|
   | `p` | `/` or `/dashboard/`, and nothing else from the address |
   | `t` | The page's title |
   | `r` | The site the reader came from, without its path or query. Left out when it is budgetpedia.ca itself |
   | `b` | 153, when the browser says that a program is driving it, so that it is counted as a bot |
   | `rnd` | A random value, so that the request isn't cached |

   - Send it with `fetch`: `mode: 'no-cors'`, `credentials: 'omit'`, `referrerPolicy: 'no-referrer'`, `keepalive: true`. Ignore any failure.
   - Send nothing unless the host is `budgetpedia.ca`. That leaves out local servers and the `web.app` address.
   - Send nothing for changes made inside the dashboard: opening it is one visit.
2. **A way for Henrik not to be counted.** Opening `https://budgetpedia.ca/#dont-count` saves a mark in that browser, and says so. Opening it again removes the mark. It works for both pages, and each browser needs it once. Read the hash before the dashboard's own code rewrites the address.
3. **The notice below,** on the front page and in the dashboard's About, before the deploy that starts the counting.
4. **A line in `CLAUDE.md`** saying what counts visits, and where its settings are.

### Proposed text (for Henrik's approval)

On the front page, after "Licences and credit", and in About, in the same place:

> **Visits to this site**
>
> We count visits with [GoatCounter](https://www.goatcounter.com/help/privacy), to see how many people use the site and how they find it. It uses no cookies. It stores totals by page, referring site, country, browser and operating system, not a record of each visitor. So that a visit is counted once, it keeps your IP address in memory for up to 8 hours, and doesn't store it. What you select in the dashboard isn't sent.

### Choices for Henrik

- **A. What to collect.** Recommended: page, referring site, country, browser and operating system. The last two show whether readers use phones, and browsers that we haven't tested. Turn off languages and screen widths. Collecting less is possible, and the text above would get shorter.
- **B. The account's name.** Recommended: `budgetpedia`, if it's free. It becomes part of the address (`budgetpedia.goatcounter.com`), and anyone can see it in the page's code.
- **C. Who can see the counts.** Recommended: only Henrik at first. Sharing them can be decided later.

### Henrik's part, before the build

1. Open an account at goatcounter.com, with the name from B. It needs an email address. A session must not do this for him.
2. In the settings, set the site's domain to `budgetpedia.ca` and the time zone to Toronto. Turn off languages, screen widths and individual page views. The settings' names may differ from these.
3. Tell the planner the account's name. No password or key is needed for this work.

**Output:** the files named above. Nothing in `data/`, `mappings/` or `output/` changes.

**Checks:**

- In a headless browser, with `budgetpedia.ca` answered from the local build and GoatCounter's address intercepted, so that nothing reaches the real count:
  - Each page sends exactly one request when opened. The dashboard sends no more after ten changes of selection, view and year, or after Back.
  - A dashboard link with a selection sends `p=/dashboard/`, and no part of the selection is in the request's address, headers or body.
  - A referring address with a path and a query is sent as its site only. Going from the front page to the dashboard sends no referring site.
  - No cookie is set or sent.
  - Nothing is sent from `127.0.0.1`, from `budgetpedia-ca.web.app`, or in a browser marked with `#dont-count`. A dashboard link with a selection still opens it when the mark is set.
  - With GoatCounter blocked or not answering, both pages load and work as before.
- The approved text is word for word on the front page and in About.
- The notice agrees with the settings that Henrik chose. If it names something that isn't collected, or leaves out something that is, this fails.
- After the deploy: Henrik opens both pages in an ordinary browser that isn't marked, and sees one visit for each in GoatCounter.

**Known limits, for reading the counts:**

- Ad blockers may stop the request, so the counts are low by an unknown share.
- Many apps, including social media ones, don't say where a reader came from. "No referring site" doesn't mean that they typed the address.
- One person on a phone and a laptop counts as two. Several people behind one connection, with the same browser, can count as one.
- Say "visits", not "people", when quoting the counts.

**Working rules:** ask the planner for a Workboxes slot before any build, browser or preview server. Never use port 8080. Commit named files only. Change the front page's "Last updated" line and commit it before building the dashboard, which takes its number from there. Don't deploy: that needs Henrik's word.

**Out of scope:** counting which selections or downloads are used; links that carry a campaign name, such as one for Bluesky; visits to the spreadsheets or to GitHub; a visit counter on the page; any other analytics service.

**Done when:** the checks before the deploy pass, and the planner has the build's version line for Henrik. The last check follows the deploy.

## Report

- **Model and usage:** Opus 5.6, in the planner session. Usage wasn't measured separately.
- **Built:** 2026-12-23, checked from ce369d0. Rebuilt from 061c4b2, where only the update date changed, and deployed at 12:23 EST with Henrik's approval ("yes, deploy it"). All 19 live files are the same as the build.
  - `web/public/visits.js`: the front page loads it, and the dashboard's build includes it (first in `main.tsx`, before the dashboard's code can change the address).
  - The notice, on the front page and in About. The line in `CLAUDE.md`.
  - `vite.config.ts`: a change to `visits.js` that isn't committed now adds the "+" to the version, and the development server may read the file.
  - Henrik opened the account, `budgetpedia`, and reported the settings done as listed in the brief, with regions off too. The session hasn't seen the settings page.
- **Check results:** all passed, in headless Chromium at 1,400 pixels wide, with GoatCounter's address intercepted.
  - One request for each page opened. After 11 changes of view, selection, measure, filter and year, then Back twice and Forward, still one.
  - A link to Toronto Water's trend sent `p=/dashboard/&t=Dashboard` and a random value. Nothing from the selection was in the address, headers or body.
  - `https://from.example/some/path?secret=1` was sent as `https://from.example`. Front page to dashboard sent no referring site.
  - No cookies set or sent, and no other outside requests.
  - Nothing from `127.0.0.1`, `budgetpedia-ca.web.app` or a marked browser, and links still opened their selections there. Marking and unmarking worked from both pages.
  - With GoatCounter blocked, and with it never answering, both pages worked.
  - A page opened in the background was counted once, when it was first seen (simulated).
  - The notice is word for word as approved in both places.
  - Not checked: that GoatCounter accepts and counts the request, which only the live site can show; Safari, Firefox and a phone.
- **What the brief got wrong:**
  - It asked for `t` to be the page's title. The dashboard's title has the reader's selection in it, so that would have sent the selection. Each page sends a fixed name instead: "Budgetpedia Toronto" or "Dashboard".
  - The mark is taken out of the address once it is read, so that reloading the page doesn't undo it. The brief didn't say so.
- **Left out, and why:** nothing.
- **Decisions still needed from Henrik:** none. The last check is Henrik's: one visit for each page in GoatCounter.
- **What the skill should learn:** nothing expected; this isn't budget work.

## Review

_(added by a fresh session)_
