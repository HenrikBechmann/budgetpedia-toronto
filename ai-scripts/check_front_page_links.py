"""Check that the links on the front page and in README.md lead to the newest published spreadsheets.

    .venv/bin/python ai-scripts/check_front_page_links.py

A Google Drive address is only an id, so a link to the wrong year or an older revision looks like any other. This
reads the name of the file behind each link from its public page, and compares it with the newest revision of that
line's year in data/products/revisions.csv: the file's own name for an .ods link, and the same without ".ods" for a
Google Sheet. Every published year needs both links, in both places, and the revision that README.md states must be
the newest. For the links to folders it shows the folder's name, for a person to look at.

It also shows the front page's "Last updated" date, and stops at one from before the newest publishing. It can't
tell whether the date was changed for this deploy.

It reads the files in this folder, not the live site, so run it before a deploy. It needs the network: one public page
for each link, one at a time. It changes nothing, and exits with 1 when something is wrong.
"""
import csv
import html
import re
import subprocess
import sys
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
# Each place, and how a line there says which year (and revision) its links are for
PLACES = {"web/public/index.html": r'<th scope="row">(?P<year>\d{4})</th>',
          "README.md": r"^- (?P<year>\d{4}), revision (?P<revision>\d+):"}
LINK = re.compile(r"https://(?:drive|docs)\.google\.com/(file|spreadsheets|drive/folders)/(?:d/)?([\w-]+)(?:/\w+)?")
KINDS = {"file": ".ods file", "spreadsheets": "Google Sheet", "drive/folders": "folder"}


def title(address):
    """The name of the file or folder at a public address, or None if it can't be read."""
    page = subprocess.run(["curl", "-sSfL", "--max-time", "60", address], capture_output=True).stdout.decode("utf-8", "replace")
    found = re.search(r"<title>(.+?) - Google (?:Drive|Sheets)</title>", page, re.S)
    return found and html.unescape(found[1])


newest = {}
with open(ROOT / "data/products/revisions.csv", encoding="utf-8", newline="") as f:
    for r in csv.DictReader(f):
        if r["year"] not in newest or int(r["revision"]) > int(newest[r["year"]]["revision"]):
            newest[r["year"]] = r

wrong, names = [], {}
for place, says in PLACES.items():
    print(f"\n{place}")
    year, seen = None, set()
    for number, line in enumerate((ROOT / place).read_text(encoding="utf-8").splitlines(), 1):
        if found := re.search(says, line):
            year = found["year"]
            stated = found.groupdict().get("revision")
            if year in newest and stated not in (None, newest[year]["revision"]):
                wrong.append(f"{place} line {number}: says {year} is at revision {stated}. The newest is {newest[year]['revision']}")
        elif not line.strip() or "</table>" in line:
            year = None  # past the list or table of years
        for link in LINK.finditer(line):
            kind, address = KINDS[link[1]], link[0]
            if address not in names:
                names[address] = title(address)
            name, what = names[address], f"{place} line {number}: the {kind} link{f' for {year}' if year else ''}"
            if name is None:
                wrong.append(f"{what} can't be read: {address}")
            elif kind == "folder":
                print(f"  line {number}: folder {name!r}")
            elif year not in newest:
                wrong.append(f"{what} leads to {name}, and nothing says for which published year")
            else:
                seen.add((year, kind))
                should = newest[year]["file"] if kind == ".ods file" else newest[year]["file"].removesuffix(".ods")
                print(f"  line {number}: {year} {kind}: {name}{'' if name == should else '   WRONG'}")
                if name != should:
                    wrong.append(f"{what} leads to {name}. The newest is {should}")
    wrong += [f"{place}: no {kind} link for {y} that can be read" for y in sorted(newest) for kind in (".ods file", "Google Sheet")
              if (y, kind) not in seen]

last = max(r["published_on"] for r in newest.values())
stated = re.search(r"Last updated (\w+ \d+, \d{4})( \(\d+\))?", (ROOT / "web/public/index.html").read_text(encoding="utf-8"))
if not stated:
    wrong.append('web/public/index.html: no "Last updated" date')
else:
    print(f"\nThe front page says: {stated[0]}. The newest spreadsheet was published on {last}")
    if datetime.strptime(stated[1], "%B %d, %Y").strftime("%Y-%m-%d") < last:
        wrong.append(f"web/public/index.html: {stated[0]!r} is before the newest publishing, {last}")
if wrong:
    sys.exit("\nWRONG:\n  " + "\n  ".join(wrong))
print("Every link leads to the newest revision of its year")
