"""Show how many tokens and how much time Claude sessions on this project used.

    .venv/bin/python ai-scripts/session_usage.py                list recent sessions
    .venv/bin/python ai-scripts/session_usage.py ID_OR_TITLE    totals for matching sessions
    .venv/bin/python ai-scripts/session_usage.py this           totals for the session running it
    ... --since 2026-12-19T13:00    count only from this local time on

Reads Claude Code's own logs in ~/.claude/projects, including those of any subagents.
It prints counts only, never the conversation. The logs are on this computer only and
may be cleaned up after some weeks, so copy the figures into the brief's Report.

The log repeats a reply's usage on several lines, so each reply is counted once.
"Working time" leaves out gaps of more than 10 minutes, which are mostly waiting.
These are token counts, not a share of the weekly allowance. Only /usage shows that.
"""

import json
import os
import re
import sys
from collections import defaultdict
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LOGS = Path.home() / ".claude" / "projects" / re.sub(r"[^A-Za-z0-9]", "-", str(ROOT))
KINDS = {
    "new input": "input_tokens",
    "cache written": "cache_creation_input_tokens",
    "cache read": "cache_read_input_tokens",
    "output": "output_tokens",
}
GAP = 600  # seconds


def read(path, since):
    """Title, times and usage by reply, from one session's log and its subagents' logs."""
    title, times, replies, bad = "", [], {}, 0
    for log in [path, *sorted(path.with_suffix("").glob("subagents/**/*.jsonl"))]:
        with open(log, encoding="utf-8") as f:
            for line in f:
                try:
                    entry = json.loads(line)
                except json.JSONDecodeError:
                    bad += 1  # a session still running may be part-way through a line
                    continue
                if log == path:
                    title = entry.get("customTitle") or title or entry.get("aiTitle") or ""
                if entry.get("type") not in ("user", "assistant") or not entry.get("timestamp"):
                    continue
                time = datetime.fromisoformat(entry["timestamp"]).astimezone()
                if since and time < since:
                    continue
                times.append(time)
                message = entry.get("message") or {}
                usage = message.get("usage")
                if entry["type"] == "assistant" and usage and message.get("model") != "<synthetic>":
                    counts = replies.setdefault((log.name, message["id"]), [message["model"], defaultdict(int)])[1]
                    for kind, key in KINDS.items():
                        counts[kind] = max(counts[kind], usage.get(key) or 0)
    return title, sorted(times), replies, bad


def main():
    args = sys.argv[1:]
    since = None
    if "--since" in args:
        at = args.index("--since")
        since = datetime.fromisoformat(args[at + 1]).astimezone()
        del args[at : at + 2]
    paths = sorted(LOGS.glob("*.jsonl"), key=os.path.getmtime, reverse=True)
    if not paths:
        sys.exit(f"No session logs in {LOGS}")
    want = args[0] if args else None
    if want == "this":
        want = os.environ.get("CLAUDE_CODE_SESSION_ID") or sys.exit("This session's ID isn't available. Use its title.")

    found = False
    for path in paths if want else paths[:15]:
        title, times, replies, bad = read(path, since)
        if want and not path.stem.startswith(want) and want.lower() not in title.lower():
            continue
        if not times:
            continue
        found = True
        working = sum(s for a, b in zip(times, times[1:]) if (s := (b - a).total_seconds()) <= GAP)
        totals = defaultdict(lambda: defaultdict(int))
        for model, counts in replies.values():
            totals[model]["replies"] += 1
            for kind, n in counts.items():
                totals[model][kind] += n
        print(f"{path.stem[:8]}  {title or '(no title)'}")
        print(f"  {times[0]:%Y-%m-%d %H:%M} to {times[-1]:%Y-%m-%d %H:%M}, working time {working / 60:.0f} min")
        for model, t in totals.items():
            print(f"  {model}: {t['replies']:,} replies, " + ", ".join(f"{kind} {t[kind]:,}" for kind in KINDS))
        if bad:
            print(f"  {bad} unreadable line(s) skipped")
    if not found:
        sys.exit("No matching session.")


if __name__ == "__main__":
    main()
