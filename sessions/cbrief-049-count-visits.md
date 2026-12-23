---
title: Count visits to the site with GoatCounter, without cookies
status: done 2026-12-23, deployed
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
  - After the deploy, Henrik's GoatCounter page showed one visit for each page (screenshot, 2026-12-23). It lists the dashboard as `/dashboard`, without the last slash.
  - Not checked: Safari, Firefox and a phone.
- **What the brief got wrong:**
  - It asked for `t` to be the page's title. The dashboard's title has the reader's selection in it, so that would have sent the selection. Each page sends a fixed name instead: "Budgetpedia Toronto" or "Dashboard".
  - The mark is taken out of the address once it is read, so that reloading the page doesn't undo it. The brief didn't say so.
- **Left out, and why:** nothing.
- **Decisions still needed from Henrik:** none.
- **What the skill should learn:** nothing expected; this isn't budget work.

## Review

**Result: passes, with one wording question.** Nothing that a reader selects goes to GoatCounter. The notice is accurate except in three details. Reviewed 2026-12-23 by a fresh session (Claude Opus 5.6). One check in a real browser is missing: changing the view, then Back (see "Not checked").

**What I checked**

- **`visits.js`, run 19 times in a small test harness** with a made-up browser, so that nothing was sent.
  - It sends one request, to `https://budgetpedia.goatcounter.com/count`, with only `p`, `t`, `rnd`, and `r` or `b` when they apply. The path and the title are fixed words.
  - A referring address is cut to its site, even with a path, a query or a user name in it. Our own site is left out.
  - It sends nothing from `127.0.0.1`, from `budgetpedia-ca.web.app`, or from another path.
  - `#dont-count` marks and unmarks from both pages, keeps the rest of the address, and says so when the browser can't save the mark.
  - A page opened in the background is counted once, when first seen. A failed request is ignored.
- **In a real browser** (Chromium), from the built files, with GoatCounter intercepted so that nothing reached the count:
  - A dashboard link opened from another site sends one request: the fixed path and title, the referring site without its path or query, the mark for an automated browser, and a random number. It has no cookie, no referrer header and nothing of the selection. No cookies are set.
  - 35 more pages opened by link sent exactly 35 requests. Going from the front page to the dashboard sends one, with no referring site.
  - `#dont-count` on the front page marks the browser and sends nothing. A dashboard link opened after that sends nothing either. Used again on the dashboard, it removes the mark and keeps the selection, and the next load is counted.
  - With GoatCounter blocked, or never answering, both pages still load and show their contents.
  - The `web.app` address sends nothing. No other outside site was contacted.
- **The notice,** sentence by sentence, against the code and GoatCounter's pages on privacy, sessions and the pixel. It is word for word as approved in both places.
- **The update number,** run on seven cases. It gives "(3)" when the line has it, and no number when the line has none or is for another day.
- **The live files.** All 19 equal `web/public/`. The build is from 061c4b2, with no uncommitted changes.

**Findings, by importance**

1. **The notice is loose in three places.**
   - GoatCounter keeps the browser's identification (its User-Agent) in memory with the IP address, for the same 8 hours. The notice names only the IP address, though the Brief mentions both.
   - "What you select in the dashboard isn't sent" is true of GoatCounter. But the selection is in the page's address, so opening or reloading a link sends it to our own host, Firebase, as with any web address.
   - "How many people use the site" isn't what is counted. The Brief itself says to say "visits".
   - Suggested text is under the question below.
2. **A failure inside `visits.js` could stop the dashboard from opening.** It runs first in the dashboard's bundle, and the call to `fetch` isn't inside a `try`. If `fetch` throws at once, as a browser extension could make it do, the error stops the script (shown in the harness). A blocked or failed request is not this case, and is handled. It should be very rare. Suggested fix: put the calls to `toggle()` and `count()` in a `try`.
3. **The update number can go missing without a word.** If the front page's line is reworded, such as "Last updated: December 23", the dashboard's build finds nothing and shows no number. Suggested fix: make the build stop when it can't find the line.

**Not checked**

- In a real browser, that changing the view inside the dashboard, then Back, sends nothing more. The reviewer's script didn't find the controls, so no view was changed. The code sends only once for each page load, and the Report says that the coding session tested this.
- GoatCounter's settings, which only Henrik can see.
- Safari, Firefox and a real phone.

**Question for Henrik**

- **Change the notice?** Recommended: yes, at the next deploy. It isn't urgent. Proposed:

  > We count visits with [GoatCounter](https://www.goatcounter.com/help/privacy), to see how many visits the site gets and how people find it. It uses no cookies. It stores totals by page, referring site, country, browser and operating system, not a record of each visitor. So that a visit is counted once for each page, it keeps your IP address and your browser's full identification in memory for up to 8 hours, and stores neither. What you select in the dashboard isn't sent to GoatCounter.
