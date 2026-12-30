"""List the rows of mappings/ that changed since the last publishing, with the approval on each.

    .venv/bin/python ai-scripts/check_approvals.py            since the last commit that changed data/products/revisions.csv
    .venv/bin/python ai-scripts/check_approvals.py COMMIT     since another commit

Run it before every publishing. It compares the files as they are now, committed or not, with the ones in that
commit, and lists every row changed, added or removed. It can't know whether a change was approved. It shows where the
approval (the status column) is no newer than the change, so that a person can say. Those rows come first:
- a changed row with the same approval as before, with one that other rows of the file already had, or with one whose
  latest date is no later than the old one's;
- an added row with an approval that the file already had, or with none;
- any new approval dated before the commit compared with or after today, or without a date;
- a removed row, because nothing is left to hold an approval;
- any change in a file without a status column, and rows in another order, because the first rule that fits is used.
The rows with a new approval follow, in short. Read them too: a date in the status column is only what someone typed.

A changed row is matched with the old row that shares the most values with it, so that a repeated code doesn't make
it look like one row removed and another added. A row with less than half its values in common, and no id of its own
to go by, is shown as removed and added.

It exits with 1 when there is anything for a person to answer, so that it can't be missed among checks that pass.
That is a question, not a mistake found. It exits with 0 when nothing changed, or every change has a new approval,
and with 2 when it can't compare. It changes nothing.
"""
import csv
import datetime
import io
import re
import subprocess
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLISHED = "data/products/revisions.csv"
CUT = 70  # the most characters shown of a value


def git(*args):
    r = subprocess.run(["git", "-C", str(ROOT), "-c", "core.quotepath=off", *args], capture_output=True)
    if r.returncode:
        print(f"check_approvals: git {args[0]}: {r.stderr.decode().strip()}", file=sys.stderr)
        sys.exit(2)
    return r.stdout.decode("utf-8-sig")


def table(text):
    """The columns, and the rows as (line of the table, {column: value})."""
    reader = csv.DictReader(io.StringIO(text, newline=""), restkey="(extra)", restval="")
    rows = [(n, {k: str(v) for k, v in r.items()}) for n, r in enumerate(reader, start=2)]
    return reader.fieldnames or [], rows


def leftover(rows, others, columns):
    """The rows that aren't among the others, on these columns. A repeated row counts as often as it is there."""
    there, out = Counter(tuple(r[c] for c in columns) for _, r in others), []
    for n, r in rows:
        k = tuple(r[c] for c in columns)
        if there[k]:
            there[k] -= 1
        else:
            out.append((n, r))
    return out


def pair(old, new, columns):
    """Match each changed row with what it was: [(old, new)], and the rows without a match."""
    compared = [c for c in columns if c != "status"]
    first = compared[0]
    ids_old, ids_new = Counter(r[first] for _, r in old), Counter(r[first] for _, r in new)
    scores = []
    for i, (n, a) in enumerate(old):
        for j, (m, b) in enumerate(new):
            filled = [c for c in compared if a[c] or b[c]]
            share = sum(a[c] == b[c] for c in filled) / len(filled) if filled else 1
            same_id = a[first] == b[first]
            if share >= 0.5 or (same_id and ids_old[a[first]] == ids_new[b[first]] == 1):
                scores.append((-share - same_id / 2, abs(n - m), i, j))
    pairs, used_old, used_new = [], set(), set()
    for _, _, i, j in sorted(scores):
        if i not in used_old and j not in used_new:
            pairs.append((old[i], new[j]))
            used_old.add(i)
            used_new.add(j)
    return (sorted(pairs, key=lambda p: p[1][0]), [r for i, r in enumerate(old) if i not in used_old],
            [r for j, r in enumerate(new) if j not in used_new])


def short(value, other=None):
    """A value cut short, around the first place where it differs from the other one."""
    start = 0
    if other is not None and len(value) > CUT:
        same = next((i for i, (a, b) in enumerate(zip(value, other)) if a != b), min(len(value), len(other)))
        start = max(0, same - CUT // 2)
    text = value[start:start + CUT].replace("\n", " ")
    return repr(("..." if start else "") + text + ("..." if start + CUT < len(value) else "")) if value else "(empty)"


def name(columns, row):
    """The first three filled columns, which tell the row apart."""
    return ", ".join(f"{c} {short(row[c])}" for c in [c for c in columns if c != "status" and row[c]][:3])


def latest(status):
    """The latest date in an approval, as 2026-12-30, or nothing."""
    return max(re.findall(r"\b20\d\d-\d\d-\d\d\b", status), default="")


def compare(before, now, since):
    """What a person must answer, and what has a new approval, for one file. since is the date of the commit compared with."""
    ask, fine = [], []
    (was, old), (columns, new) = before, now
    shared = [c for c in columns if c in was]
    for what, some, other, rows in (("added", columns, was, new), ("removed", was, columns, old)):
        for c in some:
            if c not in other:
                ask.append(f"column {c!r} {what}, with a value in {sum(bool(r[c]) for _, r in rows)} of {len(rows)} rows")
    if not shared:
        return ask, fine
    known = {r["status"] for _, r in old} if "status" in was else set()

    def judge(r, kept=None):
        """Why the approval on a row needs an answer, or nothing if it's new."""
        if "status" not in columns:
            return "the file has no status column"
        if not r["status"].startswith("approved"):
            return f"not marked approved: {short(r['status'])}"
        if r["status"] == kept:
            return f"SAME APPROVAL as before: {short(r['status'])}"
        if r["status"] in known:
            return f"an approval that the file already had: {short(r['status'])}"
        date = latest(r["status"])
        if not date:
            return f"new words, but no date: {short(r['status'])}"
        if date > datetime.date.today().isoformat():
            return f"new words, but dated after today: {short(r['status'])}"
        if kept and date <= latest(kept):
            return f"new words, but no later date than before: {short(r['status'], kept)}"
        return f"new words, but dated before that commit ({since}): {short(r['status'])}" if date < since else None

    pairs, removed, added = pair(leftover(old, new, shared), leftover(new, old, shared), shared)
    for (_, a), (n, b) in pairs:
        why = judge(b, a.get("status"))
        changes = [f"      {c}: {short(a[c], b[c])} -> {short(b[c], a[c])}" for c in shared if a[c] != b[c]]
        (ask if why else fine).append("\n".join([f"changed, line {n}: {name(columns, b)}",
                                                  f"      {why or 'new approval: ' + short(b['status'])}", *changes]))
    for n, r in added:
        why = judge(r)
        (ask if why else fine).append(f"added, line {n}: {name(columns, r)}\n      {why or 'new approval: ' + short(r['status'])}")
    for n, r in removed:
        ask.append(f"removed, was line {n}: {name(was, r)}\n      its approval was: {short(r.get('status', ''))}")
    key = lambda r: tuple(r[c] for c in shared)
    gone, came = Counter(key(r) for _, r in removed), Counter(key(r) for _, r in added)
    gone += Counter(key(a) for (_, a), _ in pairs)
    came += Counter(key(b) for _, (_, b) in pairs)

    def kept(rows, without):
        without, out = Counter(without), []
        for _, r in rows:
            if without[key(r)]:
                without[key(r)] -= 1
            else:
                out.append(key(r))
        return out
    if kept(old, gone) != kept(new, came):
        ask.append("the rows are in another order")
    return ask, fine


def main():
    args = sys.argv[1:]
    if len(args) > 1 or args and args[0].startswith("-"):
        print("Usage: check_approvals.py [COMMIT]", file=sys.stderr)
        sys.exit(2)
    base = args[0] if args else git("log", "-1", "--format=%H", "--", PUBLISHED).strip()
    print(f"Since {git('log', '-1', '--format=%h, %ad: %s', '--date=short', base, '--').strip()}\n")
    since = git("log", "-1", "--format=%ad", "--date=short", base, "--").strip()
    before = {f for f in git("ls-tree", "-r", "--name-only", base, "--", "mappings").splitlines() if f.endswith(".csv")}
    now = {str(p.relative_to(ROOT)) for p in (ROOT / "mappings").rglob("*.csv")}
    asks, fines, plain = {}, {}, []
    for f in sorted(before | now):
        if f not in now:
            asks[f] = ["the file is gone"]
            continue
        columns, rows = table((ROOT / f).read_bytes().decode("utf-8-sig"))
        if "status" not in columns:
            plain.append(f)
        old = table(git("show", f"{base}:{f}")) if f in before else (columns, [])
        ask, fine = compare(old, (columns, rows), since)
        if ask:
            asks[f] = ask
        if fine:
            fines[f] = fine
    for title, found in (("For a person to answer: was each of these approved?", asks), ("With a new approval:", fines)):
        if found:
            print(title)
            for f, items in found.items():
                print(f"\n  {f}{' (new file)' if f not in before else ''}: {len(items)}")
                for item in items:
                    print(f"    {item}")
            print()
    if plain:
        print(f"Without a status column, so no approval can be shown: {', '.join(plain)}")
    ask, fine = (sum(map(len, d.values())) for d in (asks, fines))
    print(f"{len(now)} files compared. {ask} changes to answer, {fine} with a new approval" if ask or fine
          else f"{len(now)} files compared. No row changed")
    sys.exit(1 if ask else 0)


if __name__ == "__main__":
    main()
