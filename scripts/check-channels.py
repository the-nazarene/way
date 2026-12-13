#!/usr/bin/env python3
"""List what the YouTube channels we follow have posted that the repo doesn't hold yet.

The channels are in podcast-archive/channels.json. A video counts as "held"
when its YouTube ID appears anywhere under podcast-archive/, extended-library/,
inbox/ or in PROCESSING-ROADMAP.md (so a video listed in a 00-queue.md as
deliberately left out counts as dealt with), or when it is in the "skip" list
in channels.json.

Usage:
  python scripts/check-channels.py                    # every channel, latest 40 per tab
  python scripts/check-channels.py kameron tabor      # only channels whose name contains a word
  python scripts/check-channels.py --all              # the whole channel, not just the latest
  python scripts/check-channels.py --limit 100
  python scripts/check-channels.py --json             # machine-readable
  python scripts/check-channels.py --mark-checked     # also write today's date as last_checked

It only lists. Pulling a transcript is scripts/pull-transcripts.py.
Needs yt-dlp (`python -m pip install yt-dlp`). Listing a channel is one light
request per tab; YouTube doesn't throttle it the way it throttles captions.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
CONFIG = REPO / "podcast-archive" / "channels.json"
ID_RE = re.compile(r"(?:watch\?v=|youtu\.be/|/shorts/|/live/|/embed/)([A-Za-z0-9_-]{11})")
SEARCH = ["podcast-archive", "extended-library", "inbox", "PROCESSING-ROADMAP.md"]


def held_ids() -> set[str]:
    ids: set[str] = set()
    for name in SEARCH:
        p = REPO / name
        files = [p] if p.is_file() else [f for f in p.rglob("*") if f.suffix in (".md", ".json")] if p.is_dir() else []
        for f in files:
            if f.resolve() == CONFIG.resolve():
                continue
            try:
                ids.update(ID_RE.findall(f.read_text(encoding="utf-8", errors="ignore")))
            except OSError:
                pass
    return ids


def list_tab(url: str, limit: int | None) -> list[dict] | None:
    cmd = ["yt-dlp", "--no-update", "--no-warnings", "--encoding", "utf-8", "--flat-playlist",
           "--print", "%(id)s\t%(duration)s\t%(title)s"]
    if limit:
        cmd += ["--playlist-end", str(limit)]
    r = subprocess.run(cmd + [url], capture_output=True, text=True, encoding="utf-8", errors="replace")
    rows = []
    for line in r.stdout.splitlines():
        parts = line.split("\t", 2)
        if len(parts) == 3 and re.fullmatch(r"[A-Za-z0-9_-]{11}", parts[0]):
            try:
                secs = int(float(parts[1]))
            except ValueError:
                secs = 0
            rows.append({"id": parts[0], "seconds": secs, "title": parts[2].strip()})
    if not rows and r.returncode != 0:
        # a channel with no Live tab makes yt-dlp fail; that's not an error worth reporting
        if "does not have a" in r.stderr or "This channel does not have" in r.stderr:
            return []
        return None
    return rows


def hms(s: int) -> str:
    h, rem = divmod(s, 3600)
    m, sec = divmod(rem, 60)
    return f"{h}:{m:02d}:{sec:02d}" if h else f"{m}:{sec:02d}"


def main() -> int:
    for stream in (sys.stdout, sys.stderr):
        try:
            stream.reconfigure(encoding="utf-8")
        except Exception:
            pass
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("names", nargs="*", help="only channels whose name contains one of these words")
    ap.add_argument("--limit", type=int, default=40, help="latest N videos per tab (default 40)")
    ap.add_argument("--all", action="store_true", help="list the whole channel")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--mark-checked", action="store_true", help="write today's date as last_checked for the channels checked")
    a = ap.parse_args()

    cfg = json.loads(CONFIG.read_text(encoding="utf-8"))
    skip = cfg.get("skip", {})
    held = held_ids()
    today = dt.date.today().isoformat()
    report, any_fail = [], False

    for ch in cfg["channels"]:
        if a.names and not any(n.lower() in ch["name"].lower() for n in a.names):
            continue
        urls = [f"{ch['url'].rstrip('/')}/{t}" for t in ch.get("tabs", [])] or [ch["url"]]
        pat = re.compile(ch["title_match"], re.I) if ch.get("title_match") else None
        new, seen, out_of_scope, failed = [], 0, 0, []
        ids_seen: set[str] = set()
        for u in urls:
            rows = list_tab(u, None if a.all else a.limit)
            if rows is None:
                failed.append(u)
                continue
            for v in rows:
                if v["id"] in ids_seen:
                    continue
                ids_seen.add(v["id"])
                seen += 1
                if v["id"] in held or v["id"] in skip:
                    continue
                if pat and not pat.search(v["title"]):
                    out_of_scope += 1
                    continue
                v["url"] = f"https://www.youtube.com/watch?v={v['id']}"
                v["length"] = hms(v["seconds"])
                new.append(v)
        any_fail = any_fail or bool(failed)
        report.append({"name": ch["name"], "folder": ch["folder"], "scope": ch.get("scope", ""),
                       "last_checked": ch.get("last_checked"), "listed": seen, "new": new,
                       "out_of_scope": out_of_scope, "failed": failed})
        if a.mark_checked and not failed:
            ch["last_checked"] = today

    if a.mark_checked:
        CONFIG.write_text(json.dumps(cfg, indent=2, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")

    if a.json:
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 1 if any_fail else 0

    total = 0
    for r in report:
        total += len(r["new"])
        extra = f", {r['out_of_scope']} outside scope" if r["out_of_scope"] else ""
        print(f"\n{r['name']}  ->  {r['folder']}")
        print(f"  listed {r['listed']}, new {len(r['new'])}{extra}; last checked {r['last_checked'] or 'never'}")
        for v in r["new"]:
            print(f"  NEW  {v['id']}  {v['length']:>8}  {v['title']}")
        for u in r["failed"]:
            print(f"  COULD NOT LIST {u}")
    scope = "whole channel" if a.all else f"latest {a.limit} per tab"
    print(f"\n{total} new across {len(report)} channels ({scope}).")
    return 1 if any_fail else 0


if __name__ == "__main__":
    sys.exit(main())
