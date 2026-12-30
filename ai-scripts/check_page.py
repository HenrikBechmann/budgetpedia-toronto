"""Check a yearly page's quotes, figures, row numbers, labels and links.

    .venv/bin/python ai-scripts/check_page.py 2022
    .venv/bin/python ai-scripts/check_page.py 2022 --page /tmp/copy.md   (a changed copy of the page)
    .venv/bin/python ai-scripts/check_page.py 2022 --web                 (also request the web addresses,
                                                                          except those on secure.toronto.ca)

Reads docs/{year}-budget-restated.md and compares it with working/, output/, mappings/ and the City's PDFs.
Every claim passes, fails or isn't checked. Failures and unchecked claims are listed with their line numbers.
It exits with 1 when a claim fails, and with 0 otherwise, whatever is left unchecked.

- "Not checked" means just that. Check those by other means.
- A figure passes only against the thing that the page ties it to: a row number, a cited PDF page,
  a line of the statement, a label, or the parts of its own table.
- Before "The idea behind it", a sentence that gives this year's operating surplus, revenues or expenses must have the
  statement's amount, or it fails (HEADLINES). Older amounts, differences and "without" figures there aren't checked.
- A figure of one or two digits passes against a PDF page only if the page has it with a dollar sign,
  a percent sign or a unit. A bare "47" is on too many pages to prove anything.
- Some failures are false alarms: a figure that adds up several amounts on the cited page isn't on the page itself.
- A PDF pass shows that the figure is on the page, not that it's the right figure there.
- A pass doesn't cover the unit of a PDF figure ("million" or "thousand"), and often not a minus sign.
- A label or a program is compared with a row only when it's close to the row number in the sentence. A wrong one
  further away passes unnoticed. When broken on purpose, about a third of the labels and a quarter of the programs did.
- A page reference is "not checked" when no figure or quote was tested against it, or against one of its pages.

The text of the PDFs is kept in a temporary folder, because reading them is slow the first time.
Needs macOS, for pdf_text.js.
"""

import argparse
import csv
import re
import subprocess
import sys
import tempfile
import unicodedata
import urllib.parse
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import pypdfium2

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from export_dashboard import YEARS  # noqa: E402

LEFT_ALONE = "secure.toronto.ca"  # never requested, even with --web or through a redirect
MOST_REDIRECTS = 10
TOO_MANY = "too many redirects"
ODD = "not requested, because the address isn't plain enough to be sure which host it leads to"
CACHE = Path(tempfile.gettempdir()) / "budgetpedia-pdf-text"

# The budget book's file name. 2019 to 2021 have "Budget-Public-Book", and the programs' notes have only "Public-Book".
BOOK = r"Budget-Summary|[Bb]udget-[Pp]ublic-[Bb]ook\.pdf"
PROGRAM_NOTES = r"(?<![Bb]udget-)Public-Book"
# Sentences before "The idea behind it" that give one of the year's main totals. Each must start a sentence and say "is"
# or "are" with nothing before it, so that "Without any of the support, the surplus is" isn't one. The older total,
# after "not", and the difference, before "lower", aren't the year's figures.
OPENING_ENDS = "## The idea behind it"
MONEY = r"(?P<now>\$[\d,.]*\d) (?:million|billion)"
HEADLINES = [
    rf"(?:^|(?<=[.!?] ))The (?P<item>operating surplus) (?:is|was) \$[\d,.]*\d (?:million|billion) (?:lower|higher): {MONEY}",
    rf"(?:^|(?<=[.!?] ))The {MONEY} is not spare cash",
    rf"(?:^|(?<=[.!?] ))(?:The |Normalized |The normalized )?(?P<item>operating surplus|[Rr]evenues|[Ee]xpenses) (?:is|are) {MONEY}(?! (?:lower|higher|more|less|of)\b)",
]
# The first two, which every page has, in words. Either one missing is listed as not checked
SURPLUS = ["The operating surplus is $A lower: $B", "The $B is not spare cash"]
# How the pages name documents, and the words that the file's name contains. The file must also be in the page's
# Sources list. Where several files fit, the year beside the name decides, and then the page's own year.
DOCUMENTS = [
    (r"budget book|\bbook\b|Budget Summary", BOOK),
    (r"financial report|Annual Financial Report", r"AFR|Financial-Report"),
    (r"first nine months", r"Variance Report Nine Months"),
    (r"variance report|year-end report|report on the year", r"Variance Report Year Ended"),
    (r"Briefing Note (\d+)", r"Briefing Note {0} "),
    (r"Appendix 3|list of corporate reserve (?:draws|contributions)", r"Appendix 3"),
    (r"reserve forecast|forecast of reserve balances|\bforecast\b", r"Balance Forecast"),
    (r"agenda item (\d{4}\.\w+\.\d+)", r"{0}\."),
    (r"staff report(?:'s)? appendi\w+", r"Staff Report Appendices"),
    (r"staff report", r"Staff Report(?! Appendices)"),
]
# Words that point back to a document named earlier in the section, and the files they can mean.
KINDS = BOOK + r"|Financial-Report|AFR|Variance Report|Briefing Note"     # for "the 2024 report", after another year's
POINTERS = [(r"\breport\b", r"Report"), (r"\bnotes?\b", r"Note|\.backgroundfile|Budget-Notes?|" + PROGRAM_NOTES)]
# Programs whose budget notes are cited without a link, and the words that the file's name contains.
PROGRAMS = {
    "Public Health": "Toronto Public Health", "conservation authority": "Conservation Authority",
    "Conservation Authority": "Conservation Authority", "Exhibition Place": "Exhibition Place",
    "Transportation Services": "Transportation Services", "street furniture": "Transportation Services",
    "Street furniture": "Transportation Services", "Employment & Social Services": "Employment and Social Services",
}

NUMBER = r"\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?"
FIGURE = re.compile(rf"(?P<sign>[−-])?(?P<dollar>\$)?(?P<sign2>[−-])?(?P<number>{NUMBER})(?P<unit>%| (?:thousand|million|billion)\b| percent\b)?")
CITATION = re.compile(r"(?<![\w.])(?P<pdf>PDF )?pp?\. (?P<pages>\d+(?:(?:, | and | to )\d+)*)")
ROW = re.compile(r"\b[Rr]ows? (?P<rows>\d+(?:(?:, | and | to |, and )\d+)*)")
UNITS = {" thousand": 1e3, " million": 1e6, " billion": 1e9}
LABEL_COLUMNS = ["program", "service", "activity", "category", "sub_category", "commitment_item"]


def read_csv(path):
    with open(path, encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def squash(text):
    """Text for comparing quotes: no spaces, and one style of quotation mark. Everything else counts."""
    text = unicodedata.normalize("NFKC", text)
    text = re.sub("[“”„]", '"', re.sub("[‘’ʼ]", "'", text))
    return re.sub(r"[\s\u00ad\u200b]+", "", text)


def plain(text):
    return re.sub(r"\s+", " ", text.lower().replace("&", "and")).strip()


def page_numbers(text):
    pages = []
    for part in re.split(r", and |, | and ", text):
        ends = [int(n) for n in part.split(" to ")]
        pages += range(ends[0], ends[-1] + 1)
    return pages


class Figure:
    def __init__(self, match, unit=None):
        self.text = match.group().strip()
        self.start, self.end = match.span()
        number = match["number"].replace(",", "")
        self.decimals = len(number.partition(".")[2])
        self.digits = len(number.replace(".", "").lstrip("0"))
        self.percent = bool(match["unit"]) and match["unit"] not in UNITS
        self.unit = 1 if self.percent else UNITS.get(match["unit"]) or (1 if match["dollar"] else unit or 1)
        self.value = float(number) * (-1 if match["sign"] or match["sign2"] else 1)
        self.money = bool(match["dollar"] or match["unit"] in UNITS)
        self.passed = self.failed = self.note = None

    def equals(self, amount, signed=False):
        """Does the amount, in dollars, round to this figure at the precision shown?"""
        a, b = self.value, amount / self.unit
        return abs(a - b if signed else abs(a) - abs(b)) <= 0.5 * 10 ** -self.decimals + 1e-6


class Pdf:
    def __init__(self, path):
        self.path = path
        self.pages = None

    def load(self):
        if self.pages is None:
            stat = self.path.stat()
            saved = CACHE / f"{self.path.stem}.{stat.st_size}.{int(stat.st_mtime)}.txt"
            if not saved.exists():
                tool = ["osascript", "-l", "JavaScript", str(ROOT / "ai-scripts/pdf_text.js")]
                info = subprocess.run([*tool, "info", str(self.path)], capture_output=True, text=True, check=True).stdout
                numbers = [str(n + 1) for n in range(int(info.split()[0]))]
                text = subprocess.run([*tool, "page", str(self.path), *numbers], capture_output=True, text=True, check=True).stdout
                CACHE.mkdir(exist_ok=True)
                saved.write_text(text, encoding="utf-8")
            parts = re.split(r"^--- p\. (\d+)\n", saved.read_text(encoding="utf-8"), flags=re.M)
            self.pages = {int(n): text for n, text in zip(parts[1::2], parts[2::2])}
            self.squashed = {n: squash(text) for n, text in self.pages.items()}
        return self

    def find_quote(self, quote):
        wanted = squash(quote)
        return [n for n, text in self.load().squashed.items() if wanted in text]

    def has_picture(self, page):
        """Is a good part of the page a picture? Its text can't be read."""
        with pypdfium2.PdfDocument(self.path) as pdf:
            sheet = pdf[page - 1]
            area = sheet.get_width() * sheet.get_height()
            boxes = [o.get_bounds() for o in sheet.get_objects(filter=[pypdfium2.raw.FPDF_PAGEOBJ_IMAGE])]
            return any((right - left) * (top - bottom) > 0.05 * area for left, bottom, right, top in boxes)

    def has_figure(self, figure, page):
        """True, False, or None when only a bare number of one or two digits matches."""
        text = self.load().pages.get(page, "")
        weak = False
        for m in re.finditer(rf"(?P<before>\$ ?|US\$)?(?<![\d.,])(?P<n>{NUMBER})(?P<after> ?%| ?[MB]\b| ?(?:thousand|million|billion)\b)?", text):
            number, after = float(m["n"].replace(",", "")), (m["after"] or "").strip()
            if figure.percent:
                if after == "%" and abs(number - abs(figure.value)) <= 0.5 * 10 ** -figure.decimals + 1e-9:
                    return True
                continue
            unit = {"M": 1e6, "million": 1e6, "B": 1e9, "billion": 1e9, "thousand": 1e3}.get(after)
            if any(figure.equals(number * scale) for scale in ([unit] if unit else [1, 1e3, 1e6])):
                if figure.digits >= 3 or unit or (m["before"] and figure.unit == 1):
                    return True
                weak = True
        return None if weak else False


class Page:
    def __init__(self, year, path):
        self.year, self.path = year, path
        self.lines = path.read_text(encoding="utf-8").split("\n")
        self.results = []
        self.cited = {}      # each page reference: its text, its pages, and the pages that something was tested against
        self.working = {}
        self.statement = read_csv(ROOT / f"output/{year}.statement.csv")
        rows = self.rows(year)
        self.normalized = {int(r["source_row"]): r for r in read_csv(ROOT / f"output/{year}.normalized-budget.csv") if r["source_row"]}
        self.published = {side: sum(float(r["amount"]) for r in rows.values() if r["expense_revenue"] == side)
                          for side in ("Revenues", "Expenses")}
        self.labels = {y: {r[c].strip() for r in self.rows(y).values() for c in LABEL_COLUMNS} for y in YEARS}
        self.words = set()   # column names, row kinds and the like, from the output files
        for p in (ROOT / "output").glob(f"{year}.*.csv"):
            with open(p, encoding="utf-8", newline="") as f:
                self.words |= set(next(csv.reader(f)))
        for r in read_csv(ROOT / f"output/{year}.normalized-budget.csv"):
            self.words |= {r["source_sheet"], r["row_kind"], r["group"], r["flag"], r["adj_type"], r["adj_category"]}
        self.codes = set()
        for name, column in (("classification", "rule_id"), ("groups", "rule_id"), ("journal-entries", "entry_id")):
            self.codes |= {r[column] for r in read_csv(ROOT / f"mappings/{year}.{name}.csv")}
        sources = "\n".join(self.lines).partition("\n## Sources")[2]
        files = {p.name: p for p in (ROOT / "data").rglob("*.pdf")}
        self.pdfs = {n: Pdf(files[n]) for n in re.findall(r"`(\d{4}[^`]+\.pdf)`", sources) if n in files}
        self.anchors = {path.name: self.headings(self.lines)}

    def rows(self, year):
        if year not in self.working:
            self.working[year] = {int(r["source_row"]): r for r in read_csv(ROOT / f"working/{year}.operating-budget.csv")}
        return self.working[year]

    @staticmethod
    def headings(lines):
        seen, anchors = Counter(), set()
        for line in lines:
            if m := re.match(r"#+ (.*)", line):
                text = re.sub(r"\[([^]]*)\]\([^)]*\)", r"\1", m[1]).strip().lower()
                slug = re.sub(r"[^\w\- ]", "", text).replace(" ", "-")
                anchors.add(f"{slug}-{seen[slug]}" if seen[slug] else slug)
                seen[slug] += 1
        return anchors

    def add(self, line, kind, text, result, why=""):
        self.results.append((line, kind, text, result, why))

    def test(self, index, citation, pages):
        """Note the cited pages that a figure or a quote was tested against."""
        if (index, citation.start()) in self.cited:
            self.cited[index, citation.start()][2].update(pages)

    # Links

    def check_links(self, web):
        addresses = []
        for i, line in enumerate(self.lines, 1):
            for m in re.finditer(r"\]\(((?:[^()]|\([^)]*\))*)\)", line):
                target = m[1]
                ours = re.match(r"https://github\.com/HenrikBechmann/budgetpedia-toronto/(?:raw|blob)/main/(.*)", target)
                if ours:
                    name = urllib.parse.unquote(ours[1])
                    found = subprocess.run(["git", "cat-file", "-e", f"origin/main:{name}"], cwd=ROOT, capture_output=True)
                    self.add(i, "link", target, "failed" if found.returncode else "passed", "not on origin/main")
                elif target.startswith("http"):
                    addresses.append((i, target))
                else:
                    name, _, anchor = target.partition("#")
                    path = (ROOT / "docs" / name) if name else self.path
                    if not path.exists():
                        self.add(i, "link", target, "failed", "no such file")
                        continue
                    if anchor and path.name not in self.anchors:
                        self.anchors[path.name] = self.headings(path.read_text(encoding="utf-8").split("\n"))
                    good = not anchor or anchor in self.anchors[path.name]
                    self.add(i, "link", target, "passed" if good else "failed", "no such heading")
        if web:
            # The project leaves secure.toronto.ca alone (Henrik, 2026-12-20): it's never requested.
            for i, address in addresses:
                if self.left_alone(address):
                    self.add(i, "web address", address, "not checked", f"{LEFT_ALONE} is left alone")
            addresses = [(i, a) for i, a in addresses if not self.left_alone(a)]
        with ThreadPoolExecutor(8) as pool:
            replies = list(pool.map(self.request, [a for _, a in addresses])) if web else [None] * len(addresses)
        for (i, address), reply in zip(addresses, replies):
            result = {None: "not checked", 200: "passed", 206: "passed", 403: "not checked", LEFT_ALONE: "not checked"}.get(reply, "failed")
            why = {None: "not requested", 0: "no reply", TOO_MANY: TOO_MANY, ODD: ODD, LEFT_ALONE: f"redirects to {LEFT_ALONE}, which is left alone"}
            self.add(i, "web address", address, result, why.get(reply, f"reply {reply}"))

    @staticmethod
    def left_alone(address):
        """True for any address on secure.toronto.ca, by host name only, whatever the path or query."""
        # A name can end with a dot and still be the same host.
        return (urllib.parse.urlsplit(address).hostname or "").lower().rstrip(".") == LEFT_ALONE

    @classmethod
    def request(cls, address):
        """The reply's number, or LEFT_ALONE if a redirect leads there. Asks for the first byte only.

        Uses curl, because Python here has no certificates. Curl isn't told to follow redirects: each new address is
        tested first, so that a redirect can't lead to the host that is left alone. Curl and Python can read an oddly
        spelled address differently, so only plain host names are requested. -q leaves out curl's own settings file,
        which could turn redirects on, and -g stops curl from expanding brackets and braces.
        """
        for _ in range(MOST_REDIRECTS + 1):
            if cls.left_alone(address):
                return LEFT_ALONE
            parts = urllib.parse.urlsplit(address)
            if parts.scheme not in ("http", "https") or not re.fullmatch(r"[a-z0-9.-]+", parts.hostname or ""):
                return ODD
            reply = subprocess.run(["curl", "-q", "-g", "-s", "-r", "0-0", "-o", "/dev/null", "-A", "Mozilla/5.0", "--max-time", "30",
                                    "-w", "%{http_code} %{redirect_url}", address], capture_output=True, text=True)
            number, _, address = reply.stdout.strip().partition(" ")
            if not address:
                return int(number or 0)
        return TOO_MANY

    # Documents

    def pick(self, pattern, year):
        """The file in the Sources list that fits, or None if none does or more than one does."""
        names = [n for n in self.pdfs if re.search(pattern, n)]
        for y in (year, str(self.year)):
            if len(names) > 1:
                names = [n for n in names if n.startswith(y)] or names
        return names[0] if len(names) == 1 else None

    def mentions(self, line, linked):
        """Every document named in a line, as (position, file name or None, pattern for a pointer or None)."""
        found = [(pos, name, None) for pos, name in linked]
        covered = [m.span() for m in re.finditer(r'"[^"]*"', line)]
        for words, pattern in DOCUMENTS:
            for m in re.finditer(words, line):
                if any(a <= m.start() < b for a, b in covered):
                    continue
                covered.append(m.span())
                year = re.search(r"(20\d\d)(?: City| Annual| operating)?['’s ]*$", line[:m.start()])
                year = year or re.match(r" for (20\d\d)\b", line[m.end():])
                found.append((m.end(), self.pick(pattern.format(*map(re.escape, m.groups())), year[1] if year else str(self.year)), None))
        for m in re.finditer(r"budget notes?\b", line):
            before = [(line.rfind(w, 0, m.start()), w) for w in PROGRAMS if w in line[:m.start()]]
            year = re.search(r"(20\d\d) $", line[:m.start()])
            name = self.pick(re.escape(PROGRAMS[max(before)[1]]), year[1] if year else str(self.year)) if before else None
            found.append((m.end(), name, None if name else (PROGRAM_NOTES + r"|Budget-Notes?|\d{4}\.(?!Briefing|Appendix|Staff|Reserves|Operating)[^.]+\.backgroundfile", None)))
        for words, pattern in POINTERS:
            found += [(m.end(), None, (pattern, (re.findall(r"(20\d\d) $", line[:m.start()]) or [None])[0])) for m in re.finditer(words, line)
                      if not any(a <= m.start() < b for a, b in covered) and not line[:m.start()].endswith("budget ")]
        # A link right after a name settles which document it is.
        return sorted(found, key=lambda f: f[0])

    def document(self, index, position):
        """The document meant at a position: the nearest one named before it, back to the section's heading."""
        wanted = None
        line, column, header = self.text[index], None, index
        if line.lstrip().startswith("|"):                  # in a table: its own cell, then the column's header, then above
            column = line.count("|", 0, position)
            while header and self.text[header - 1].lstrip().startswith("|"):
                header -= 1
        for i in range(index, -1, -1):
            for pos, name, pointer in reversed(self.named[i]):
                if i == index and pos > position:
                    continue
                if column and i >= header and self.text[i].count("|", 0, pos) != column:
                    continue
                if wanted and pointer and pointer[0] == wanted[0] and not wanted[1]:
                    wanted = pointer                       # "that note", after "the 2025 note"
                if wanted and not (name and re.search(wanted[0], name)):
                    continue
                if name and wanted and wanted[1]:
                    kind = re.search(KINDS, name)
                    same = BOOK if re.search(BOOK, name) else kind and kind[0]
                    return self.pick(rf"^{wanted[1]}.*(?:{same})", wanted[1]) if kind else None
                if name:
                    return name
                if not pointer:
                    return None
                wanted = pointer
            if self.lines[i].startswith("#"):
                return None
        return None

    # The body

    def prepare(self):
        """Take links and emphasis out of each line, and note which documents it names."""
        self.text, self.named = [], []
        for line in self.lines:
            line = re.sub(r"\*\*|(?<![\w*\"])\*(?=\w)|(?<=[\w.])\*(?![\w*])", "", line)
            linked, out, last = [], "", 0
            for m in re.finditer(r"\[([^]]*)\]\((https?:[^)]*)\)|\[([^]]*)\]\([^)]*\)", line):
                out += line[last:m.start()] + (m[1] if m[1] is not None else m[3])
                last = m.end()
                if m[2]:
                    number = re.search(r"backgroundfile-\d+|item=([\w.]+)|/(\w{4}-[^/]+)\.pdf", m[2])
                    key = number and (number[1] or number[2] or number[0])
                    linked += [(len(out) + 1, n) for n in self.pdfs if key and key in n]
            self.text.append(out + line[last:])
            self.named.append(self.mentions(self.text[-1], linked))

    @staticmethod
    def sentences(line):
        if line.lstrip().startswith("|"):
            return [(0, len(line))]
        ends = [m.end() for m in re.finditer(r"(?:(?<!\bp)(?<!\bpp)[.?!]|:)[\"”)]*\s+(?=[\"“(\[$`A-Z−])", line)]
        return list(zip([0] + ends, ends + [len(line)]))

    def check_headlines(self, line, figures):
        """The main totals in the opening sections, against the statement."""
        for pattern in HEADLINES:
            for m in re.finditer(pattern, line):
                self.headlines.add(pattern)
                item = (m.groupdict().get("item") or "operating surplus").capitalize()
                amount = next(float(r["amount"]) for r in self.statement if (r["section"], r["item"], r["group"]) == ("Operating", item, ""))
                for f in figures:
                    if f.start <= m.start("now") < f.end:
                        if f.equals(amount):
                            f.passed = "the statement"
                        else:
                            f.failed = f"the statement's {item.lower()}: ${abs(amount) / 10**6:,.1f} million"

    def check_body(self):
        table, table_unit, table_cite = None, None, None
        opening, self.headlines = True, set()
        for index, line in enumerate(self.text):
            number = index + 1
            if line.startswith("#"):
                if line.startswith(OPENING_ENDS):
                    opening = False
                    for pattern, words in zip(HEADLINES, SURPLUS):
                        if pattern not in self.headlines:
                            self.add(number, "figure", "the year's operating surplus", "not checked", f"no opening sentence that this script knows as \"{words}\"")
                if line.startswith("## Sources"):
                    for m in re.finditer(r"`(\d{4}[^`]+\.(?:pdf|xlsx))`", "\n".join(self.text[index:])):
                        at = index + 1 + "\n".join(self.text[index:])[:m.start()].count("\n")
                        self.add(at, "file name", m[1], "passed" if list((ROOT / "data").rglob(m[1])) else "failed", "not in data/")
                    return
                continue
            is_table = line.lstrip().startswith("|")
            cells = [c.strip() for c in line.strip().strip("|").split("|")] if is_table else None
            if is_table and table is None:                       # the header
                table = {"header": cells, "rows": [], "line": number}
                units = [re.search(r"\$(?: (million|thousand))?", cell) for cell in cells]
                first = next((u[1] for u in units if u and u[1]), None)     # for columns that don't give one
                table_unit = [UNITS.get(f" {u[1] if u else first}", 1) for u in units]
                before = next((i for i in range(index, max(index - 3, -1), -1) if CITATION.search(self.text[i])), None)
                table_cite = None
                if before is not None:
                    c = list(CITATION.finditer(self.text[before]))[-1]
                    if before == index or len(self.text[before]) - c.end() < 5:
                        table_cite = (self.document(before, c.start()), page_numbers(c["pages"]), before, c)
                continue
            if is_table and re.fullmatch(r"[\s|:-]+", line):
                continue
            if not is_table and table:
                self.finish_table(table)
                table = None
            figures = self.find_figures(line, table_unit if is_table else None)
            for start, end in self.sentences(line):
                self.check_sentence(index, start, end, [f for f in figures if start <= f.start < end], is_table)
            if opening and not is_table:
                self.check_headlines(line, figures)
            if is_table:
                self.check_table_row(index, table, cells, figures, table_cite)
                table["rows"].append((number, cells, figures))
            self.pending = getattr(self, "pending", []) + [(number, f, line) for f in figures]
        if table:
            self.finish_table(table)

    def find_figures(self, line, unit):
        """Every number that states something: not a year, date, row, page, rule code, name, quote or label."""
        hidden = [m.span() for p in (r"`[^`]*`", r'"[^"]*"', CITATION, ROW, r"\b20\d\d-\d\d-\d\d\b", r"COVID-19",
                  r"\b(?:January|February|March|April|May|June|July|August|September|October|November|December) \d+(?:, 20\d\d)?",
                  r"\b(?:19|20)\d\d(?:\.[A-Z]+\d+\.\d+)?\b(?![,.]\d)", r"\b[A-Z]+\d+\b", r"\b(?:Briefing Note|Appendix|Section|Sections|[Cc]hanges?|note|Figure|[Rr]evisions?) \d+\w?(?:(?:, | and |/)\d+)*",
                  r"^\s*\d+\. ") for m in re.finditer(p, line)]
        return [Figure(m, unit and unit[min(line.count("|", 0, m.start()) - 1, len(unit) - 1)]) for m in FIGURE.finditer(line)
                if not any(a <= m.start("number") < b for a, b in hidden) and not re.match(r"\w", line[m.end():m.end() + 1] or " ")
                and not re.search(r"[A-Za-z]$", line[:m.start()])]

    def check_sentence(self, index, start, end, figures, is_table):
        line, number = self.text[index], index + 1
        citations = [m for m in CITATION.finditer(line, start, end)]
        refs = [m for m in ROW.finditer(line, start, end)]
        for c in citations:
            self.cited[index, c.start()] = (c.group(), page_numbers(c["pages"]), set())
        quotes = [m for m in re.finditer(r'"([^"]+)"', line) if start <= m.start() < end]
        codes = [m for m in re.finditer(r"`([^`]+)`", line) if start <= m.start() < end]
        years = [self.year] + [int(y) for y in dict.fromkeys(re.findall(r"\b20\d\d\b", line)) if int(y) in YEARS and int(y) != self.year]

        for m in re.finditer(r"\b[CDEGJR]\d\d\b", line[start:end]):
            self.add(number, "rule code", m[0], "passed" if m[0] in self.codes else "failed", "not in mappings/")
        for m in codes:
            if re.search(r"\bstarts? with $", line[:m.start()]) and any(x.startswith(m[1]) for y in years for x in self.labels[y]):
                self.add(number, "label", m[1], "passed")
            else:
                self.check_label(number, m[1], years, figures)

        # Quotes: on the cited page, or else a label in the City's file
        for m in quotes:
            label = re.search(r"(?:label\w*|row|named|under)(?: (?:only|as|just|is|the|a))*[ ,]*$", line[:m.start()]) or re.match(r'" (?:rows?|label)\b', line[m.end() - 1:])
            is_label = any(m[1] in self.labels[y] for y in years)
            cite = next((c for c in citations if c.start() > m.start()), None) or (citations[-1] if citations else None)
            if is_label and (label or not cite):
                self.add(number, "label", m[1], "passed")
                continue
            if not cite and re.search(r"\blabel\w* $", line[:m.start()]):
                self.add(number, "label", m[1], "failed", "not a label in the City's file")
                continue
            later = None if cite else next((c for c in CITATION.finditer(line) if c.start() > m.start()), None)
            if not cite and not later:
                self.add(number, "quote", m[1], "not checked", "no page cited")
                continue
            name = self.document(index, (cite or later).start())
            pages = page_numbers((cite or later)["pages"])
            if not name:
                self.add(number, "quote", m[1], "not checked", "can't tell which document is cited")
                continue
            found = self.pdfs[name].find_quote(m[1])
            if set(found) & set(pages):
                self.add(number, "quote", m[1], "passed")
                self.test(index, cite or later, set(found) & set(pages))
            elif cite:
                self.test(index, cite, pages)
                where = f"on p. {', '.join(map(str, found[:8]))}" if found else "nowhere in it"
                self.add(number, "quote", m[1], "failed", f"not on p. {', '.join(map(str, pages))} of {name}; {where}")
            else:
                self.add(number, "quote", m[1], "not checked", "no page cited in the same sentence")

        # Figures with a citation. The nearest one before it must be on the page. Others may be.
        last = start
        for c in citations:
            name = self.document(index, c.start())
            group = [f for f in figures if last <= f.start < c.start()]
            last = c.end()
            for f in group:
                if not name:
                    f.note = "can't tell which document is cited"
                    continue
                pages = page_numbers(c["pages"])
                hits = [self.pdfs[name].has_figure(f, p) for p in pages]
                close = f is group[-1] and c.start() - f.end < 60 and not f.percent
                self.test(index, c, [p for p, hit in zip(pages, hits) if hit])
                if True in hits:
                    f.passed = "PDF"
                elif None in hits:
                    f.note = "on the page, but too short a number to be sure"
                elif re.search(r"\b(?:together|in total|in all|combined)\b", line[f.end:c.start()]):
                    f.note = f"not on p. {c['pages']} of {name}, but it's given as a sum"
                elif re.match(r" (?:more|less|higher|lower)\b", line[f.end:]) or re.search(r"\babout (?:\$[\w. ]+ and )?$", line[:f.start]):
                    f.note = f"not on p. {c['pages']} of {name}, but it's given as a difference or an estimate"
                elif any(self.pdfs[name].has_picture(p) for p in pages if p in self.pdfs[name].pages):
                    f.note = f"not in the text of p. {c['pages']} of {name}, but part of that page is a picture"
                elif close and len(pages) == 1 and (f.money or is_table):
                    others = [p for p in self.pdfs[name].load().pages if self.pdfs[name].has_figure(f, p)][:6] if f.digits >= 4 else []
                    self.test(index, c, pages)
                    f.failed = f"not on p. {pages[0]} of {name}" + (f"; a match on p. {', '.join(map(str, others))}" if others else "")
                else:
                    f.note = f"not on p. {', '.join(map(str, pages))} of {name}"

        # Figures in a sentence that names a line of the statement
        for r in self.statement:
            name = {"Operating surplus": "surplus"}.get(r["item"], r["group"] or r["item"])
            if re.search(rf"\b{re.escape(name)}\b", line[start:end], re.I):
                for f in figures:
                    if f.digits >= 4 and f.equals(float(r["amount"])):
                        f.passed = "the statement"

        # Row numbers
        for ref in refs:
            self.check_rows(line, number, start, end, ref, refs, figures, quotes + codes, years, is_table)

    def check_label(self, number, text, years, figures):
        if text.strip() in self.labels[self.year] or any(text.strip() in self.labels[y] for y in years):
            self.add(number, "label", text, "passed")
            total = sum(float(r["amount"]) for r in self.rows(self.year).values() if r["commitment_item"].strip() == text.strip())
            for f in figures:
                if total and f.digits >= 3 and f.equals(total):
                    f.passed = "label total"
        elif text in self.words or text in self.codes:
            self.add(number, "label", text, "passed")
        elif re.search(r"[/(]|\.\w{3,4}$|^\.", text) and not any(text in self.labels[y] for y in self.labels):
            found = (ROOT / text).exists() or list((ROOT / "data").rglob(text)) if re.search(r"\.\w{3,4}$", text) else False
            self.add(number, "name in code style", text, "passed" if found else "not checked", "not a label, column or file")
        else:
            others = [str(y) for y in self.labels if text.strip() in self.labels[y]]
            self.add(number, "label", text, "failed", f"not in {self.year}'s file" + (f"; it is in {', '.join(others)}" if others else " or any other year's"))

    def check_rows(self, line, number, start, end, ref, refs, figures, labels, years, is_table):
        wanted = page_numbers(ref["rows"])
        text = ref.group()
        # The figure that the sentence ties to this row: inside the brackets, just before them, or just after the row number.
        opened = line.rfind("(", start, ref.start())
        closed = line.find(")", ref.end(), end)
        inside = opened >= 0 and ")" not in line[opened:ref.start()] and closed >= 0
        money = [f for f in figures if f.money or is_table]
        before = [f for f in money if f.end <= (opened if inside else ref.start())]
        after = [f for f in money if ref.end() <= f.start < (closed if inside else end)]
        next_ref = next((r.start() for r in refs if r.start() > ref.start()), end)
        after = [f for f in after if f.start < next_ref]
        tied = None
        if inside:
            last_ref = max([r.end() for r in refs if r.end() <= opened], default=start)
            alone = [f for f in before if f.start >= last_ref]       # "$38.5 million in Transportation Services (row 20173)"
            tied = after[0] if after else alone[0] if len(alone) == 1 else before[-1] if before and opened - before[-1].end < 3 else None
        elif after and re.fullmatch(r"[,:]? ?(?:is|are|was|of|at|has|for|comes? to|which is|-|−|exactly|only|\s|,)*", line[ref.end():after[0].start]):
            tied = after[0]
        if re.search(r"\b(?:less|plus|minus|without)\b[^,;]{0,30}$", line[start:ref.start()]):     # a step in a sum
            tied = None
        if tied and re.match(r" (?:more|less|higher|lower|of the|too)\b", line[tied.end:]):
            tied = None
        near = [m for m in labels if 0 <= m.start() - ref.end() < 60 and m.start() < next_ref or inside and 0 <= opened - m.end() < 30]
        for year in years:
            rows = [self.rows(year).get(n) for n in wanted]
            if None in rows:
                continue
            amounts = [float(r["amount"]) for r in rows]
            totals = [sum(amounts)]
            if len(rows) > 1:          # or one of the rows, or only their costs or only their revenues
                totals += amounts + [sum(a for a, r in zip(amounts, rows) if r["expense_revenue"] == side) for side in self.published]
            every = [self.rows(year).get(n) for r in refs for n in page_numbers(r["rows"])]
            hits = [f for f in money if any(f.equals(a) for a in totals)]
            if len(refs) > 1 and None not in every:            # or all the rows that the sentence names, if this one matters to the sum
                whole = sum(float(r["amount"]) for r in every)
                hits += [f for f in money if f.equals(whole) and not f.equals(whole - sum(amounts))]
            hits = [f for f in hits if f.digits >= 2]
            for f in hits:
                f.passed = "row"
            names = {r[c].strip() for r in rows for c in LABEL_COLUMNS}
            named = [m for m in near if m[1].strip() in names]
            program = any(p and (plain(p) in plain(line[start:end])) for p in {r["program"] for r in rows})
            # A label or a program beside a row that the amount fits. It must be this row's, or another row's in the sentence.
            others = {r[c].strip() for r in every if r for c in LABEL_COLUMNS}
            strange = [m[1] for m in near if m[1].strip() in self.labels[year] - others]
            same = lambda p: plain(p).replace("services", "service")       # the City spells "Police Service Board" both ways
            programs = {p for p in {r["program"] for r in self.rows(year).values()} if p.strip() not in ("", "0") and same(p) in same(line[start:end])}
            programs = {p for p in programs if not any(p != q and same(p) in same(q) for q in programs)}
            program = program or any(same(r["program"]) in map(same, programs) for r in rows)
            if hits and not named and strange:
                self.add(number, "row", text, "failed", f"the amount fits, but the label is {rows[0]['commitment_item']}, not {strange[0]}")
                break
            if hits and programs and not program:
                stray = not programs & others and not is_table      # in a table, the name may be the payer's
                self.add(number, "row", text, "failed" if stray else "not checked",
                         f"the amount fits, but the program is {rows[0]['program']}" + ("" if stray else ", which the sentence doesn't name"))
                break
            if hits or named or (program and not money and not near):
                what = "amount" if hits else "label" if named else "program"
                self.add(number, "row", text, "passed", what)
                break
        else:
            first = [self.rows(self.year).get(n) for n in wanted]
            says = "; ".join(f"{n}: {r['program']}, {r['commitment_item']}, {float(r['amount']):,.2f}" if r else f"{n}: no such row" for n, r in list(zip(wanted, first))[:3])
            if tied and not is_table or near or None in first or not wanted:
                self.add(number, "row", text, "failed", f"the file has {says}")
            else:
                self.add(number, "row", text, "not checked", f"{'only the program matches' if program else 'nothing beside it to compare'}; the file has {says}")
            hits = []
        if tied and not is_table and not tied.passed:
            tied.failed = f"not the amount of {text}"

    # Tables

    def statement_value(self, name, header):
        """What a line of a main table should show, as a list of acceptable dollar amounts by column name."""
        name = re.sub(r" \(.*", "", name)
        if name == "Detailed budget":
            name = None
        if "normalized" in header.lower():
            for r in self.statement:
                if name == (r["group"] or r["item"]):
                    return float(r["amount"]) * (-1 if r["item"] in ("Revenues", "Operating surplus") else 1)
        if header.lower().startswith("city's detailed budget"):
            total = self.published["Revenues"] + self.published["Expenses"]
            return {"Revenues": -self.published["Revenues"], "Expenses": self.published["Expenses"],
                    "Operating surplus": -total, "Balance": -total}.get(name)
        return None

    def check_table_row(self, index, table, cells, figures, cite):
        line, number, header = self.text[index], index + 1, table["header"]
        # Which figures are in which column
        edges = [m.start() for m in re.finditer(r"\|", line)]
        columns = defaultdict(list)
        for f in figures:
            columns[sum(e < f.start for e in edges) - 1].append(f)
        alone = {c: fs[0] for c, fs in columns.items() if c < len(cells) and cells[c].replace("_", "") == fs[0].text}

        def expect(column, amount, what, signed=True):
            if f := alone.get(column):
                if f.equals(amount, signed):
                    f.passed = what
                else:
                    f.failed = f"{what} is {amount:,.2f}"

        first = header[0].lower()
        groups = {"revenues": "Revenues", "expenses": "Expenses", "internal transfers": "Internal transfers"}
        if "normalized" in [h.lower() for h in header]:                              # the result
            for c, h in enumerate(header[1:], 1):
                value = self.statement_value(cells[0], h)
                if value is not None:
                    expect(c, value, "the statement" if "normalized" in h.lower() else "the City's total")
        elif first in groups and len(header) > 1 and "$" in header[1]:               # revenues, expenses, transfers
            whole = self.statement_value(groups[first], "normalized")
            name = {"Total": groups[first]}.get(cells[0], cells[0])
            value = self.statement_value(name, "normalized")
            if value is not None:
                expect(1, value, "the statement")
                if len(header) > 2 and header[2] == "Share" and 2 in alone and whole:
                    f = alone[2]
                    share = 100 * value / whole
                    good = abs(f.value - share) <= 0.5 * 10 ** -f.decimals + 1e-9
                    f.passed, f.failed = ("share", None) if good else (None, f"the share is {share:.2f}%")
        elif [h.lower() for h in header[1:]] == ["revenues", "expenses"]:            # from the City's totals to ours
            for c, side in ((1, "Revenues"), (2, "Expenses")):
                if cells[0] == "Normalized":
                    expect(c, self.statement_value(side, "normalized"), "the statement")
                elif cells[0] == "City's detailed budget":
                    expect(c, self.statement_value(side, "city's detailed budget"), "the City's total")

        # A column of row numbers
        at = [c for c, h in enumerate(header) if re.fullmatch(r"(?:\w+ )?[Rr]ow", h)]
        for c in at:
            if c >= len(cells) or not re.fullmatch(r"\d+", cells[c]):
                continue
            if c in alone:
                figures.remove(alone.pop(c))
            row = self.rows(self.year).get(int(cells[c]))
            if not row:
                self.add(number, "row", cells[c], "failed", "no such row")
                continue
            wrong, right = [], 0
            names = {plain(row[k]) for k in LABEL_COLUMNS}
            for k, cell in enumerate(cells):
                owner = max([a for a in at if a < k], default=at[0])
                h = header[k].lower() if k < len(header) else ""
                if k in alone and h in ("$", "$ millions", "$ thousands"):
                    good = alone[k].equals(float(row["amount"]))
                    right, wrong = right + good, wrong + ([] if good else [f"amount {float(row['amount']):,.2f}"])
                    if good:
                        alone[k].passed = alone[k].passed or "row"
                    else:
                        alone[k].failed = f"row {cells[c]} is {float(row['amount']):,.2f}"
                elif owner == c and (h in ("label", "where", "program", "service") or h.startswith("label in")):
                    good = plain(cell.strip("`\"")) in names
                    right, wrong = right + good, wrong + ([] if good else [f"{h}: {row['program']}, {row['service']}, {row['commitment_item']}"])
                elif h == "rule" and int(cells[c]) in self.normalized:
                    good = self.normalized[int(cells[c])]["rule_id"] == cell
                    right, wrong = right + good, wrong + ([] if good else [f"rule {self.normalized[int(cells[c])]['rule_id']}"])
            self.add(number, "row", cells[c], "failed" if wrong else "passed" if right else "not checked", "the file has " + "; ".join(wrong) if wrong else "nothing beside it to compare")

        # A column of PDF pages
        if header[-1] == "PDF page" and re.fullmatch(r"\d+(?: and \d+)*", cells[-1]):
            for f in columns.pop(len(cells) - 1, []):
                figures.remove(f)
            column = header.index("Budget book") if "Budget book" in header else 1
            name = self.pick(BOOK, str(self.year)) if "Budget book" in header or "budget book" in first else self.pick("Balance Forecast", str(self.year))
            f, pages = alone.get(column), page_numbers(cells[-1])
            if f and name:
                hits = [self.pdfs[name].has_figure(f, p) for p in pages]
                if True in hits:
                    f.passed = "PDF"
                elif None in hits or len(pages) > 1:
                    f.note = "two pages are cited, so it may be a sum" if len(pages) > 1 else "on the page, but too short a number to be sure"
                elif "Forecast" in name:
                    f.note = f"not on p. {pages[0]} of {name}, but it may be a sum of several lines there"
                else:
                    f.failed = f"not on p. {pages[0]} of {name}"
        # A citation just above the table covers it, loosely
        if cite and cite[0]:
            for f in figures:
                on = [p for p in cite[1] if self.pdfs[cite[0]].has_figure(f, p)]
                self.test(*cite[2:], on)
                if on and not f.passed and not f.failed:
                    f.passed = "PDF"

    def finish_table(self, table):
        """Where a table has a total, check that each column adds up to it, within rounding."""
        total = next((r for r in table["rows"] if r[1][0] == "Total" or (r[1][0] == "" and "Total" in r[1])), None)
        if not total:
            return
        parts = [r for r in table["rows"] if r[0] < total[0]]
        for c, cell in enumerate(total[1]):
            def value(text):
                text = text.replace(",", "").replace("−", "-").replace("$", "")
                return float(text) if re.fullmatch(r"-?\d+(?:\.\d+)?", text) else None
            if value(cell) is None or any(value(r[1][c]) is None and r[1][c] for r in parts):
                continue
            f = next((f for f in total[2] if f.text == cell), None)
            places = max(len(r[1][c].partition(".")[2]) for r in parts + [total])
            gap = abs(sum(value(r[1][c]) or 0 for r in parts) - value(cell))
            if f and gap <= 0.5 * 10 ** -places * (len(parts) + 1) + 1e-6:
                f.passed = f.passed or "adds up"
            elif f:
                f.failed = f.failed or f"the column's parts are {gap:,.2f} off this total"

    # The report

    def run(self, web):
        self.prepare()
        with ThreadPoolExecutor(4) as pool:
            list(pool.map(Pdf.load, self.pdfs.values()))
        self.check_links(web)
        self.check_body()
        for (index, _), (text, pages, tested) in self.cited.items():
            left = [p for p in pages if p not in tested]
            why = f"no figure or quote matched on p. {', '.join(map(str, left))}" if tested else "no figure or quote was tested against it"
            self.add(index + 1, "page reference", text, "not checked" if left else "passed", why)
        for number, f, line in self.pending:
            context = re.sub(r"\s+", " ", line[max(0, f.start - 45):f.end + 30]).strip()
            result = "failed" if f.failed else "passed" if f.passed else "not checked"
            self.add(number, "figure", f"{f.text}  in  …{context}…", result, f.failed or f.note or "nothing on the page ties it to a source")

    def report(self):
        for wanted in ("failed", "not checked"):
            print(f"\n{wanted.upper()}")
            found = sorted(r for r in self.results if r[3] == wanted)
            web = [r for r in found if r[1] == "web address" and r[4] == "not requested"]
            for line, kind, text, _, why in found:
                if (line, kind, text, wanted, why) not in web:
                    print(f"  line {line}: {kind}: {text}" + (f"  [{why}]" if why else ""))
            if web:
                print(f"  {len(web)} web addresses. To request them, add --web.")
            if not found:
                print("  none")
        counts = Counter((r[1], r[3]) for r in self.results)
        kinds = list(dict.fromkeys(r[1] for r in sorted(self.results, key=lambda r: r[1])))
        print(f"\n{self.path.name}\n{'':20}{'passed':>9}{'failed':>9}{'not checked':>13}")
        for kind in kinds + ["all"]:
            row = [sum(n for (k, r), n in counts.items() if r == result and kind in (k, "all")) for result in ("passed", "failed", "not checked")]
            print(f"{kind:20}{row[0]:>9}{row[1]:>9}{row[2]:>13}")
        return row[1]


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__.partition("\n")[0])
    parser.add_argument("year", type=int)
    parser.add_argument("--page", type=Path, help="check this file instead of the one in docs/")
    parser.add_argument("--web", action="store_true", help="also request each web address")
    options = parser.parse_args()
    page = Page(options.year, options.page or ROOT / f"docs/{options.year}-budget-restated.md")
    page.run(options.web)
    failed = page.report()
    if failed:
        sys.exit(f"\n{failed} {'claim' if failed == 1 else 'claims'} FAILED. They are listed at the top")
