#!/usr/bin/env python3
"""Build the Reading Room: the public front door to this repo.

Reads site/data/cards/*.json, checks every source against the repo, and
writes a static site to site/dist/ (index.html, app.js, styles.css,
data.json). No server, no AI, no secrets.

What "checks every source against the repo" means, concretely:

  * A scripture reference ("Matthew 9:13; 12:7", "Luke 18:13-14") is
    resolved against christianity/Incoming/kjv/. If the verses are there the
    source is stamped HELD and the verse text is embedded so the reader pane
    can show the passage itself, with the cited phrase highlighted. If the
    phrase is NOT in the verse, the build fails loudly: a card may not claim
    wording the text doesn't contain.
  * A repo file + phrase ("christianity/Incoming/didache-full-text.md",
    "holy vine of David") is grepped. Found: HELD, with the matching line as
    the snippet. Not found: the build fails.
  * A link with no repo path is NOT YET HELD: public domain but not in the
    collection. The reader pane links out and says so.

So the stamps on the site are never hand-written. They are a build result,
and the build refuses to publish a citation it can't find.

Usage:
    python site/build.py            # writes site/dist/
    python site/build.py --check    # verify only, write nothing
"""

import json
import re
import shutil
import sys
from pathlib import Path

import desk_links  # The Desk's verse and go-deeper index; see site/DESK.md

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
CARDS = SITE / "data" / "cards"
KJV = ROOT / "christianity" / "Incoming" / "kjv"
DIST = SITE / "dist"
REPO_URL = "https://github.com/the-nazarene/way/blob/main/"

BOOK_FILES = {}
for p in sorted(KJV.glob("[0-9][0-9]-*.md")) if KJV.exists() else []:
    first = p.read_text(encoding="utf-8").splitlines()[0]
    m = re.match(r"# (.+?) \(King James Version\)", first)
    if m:
        BOOK_FILES[m.group(1).lower()] = p

ALIASES = {
    "mt": "matthew", "mk": "mark", "lk": "luke", "jn": "john", "rom": "romans",
    "1 cor": "1 corinthians", "2 cor": "2 corinthians", "gal": "galatians",
    "heb": "hebrews", "jas": "james", "1 pet": "1 peter", "2 pet": "2 peter",
    "hos": "hosea", "jer": "jeremiah", "isa": "isaiah", "ps": "psalms", "psalm": "psalms",
}

REF_RE = re.compile(r"^\s*([1-3]?\s?[A-Za-z ]+?)\s+(\d+):(\d+)(?:-(\d+))?\s*$")


def norm(s):
    return re.sub(r"[^a-z0-9 ]", "", s.lower().replace("’", "'"))


def load_book(name):
    key = ALIASES.get(name.lower(), name.lower())
    path = BOOK_FILES.get(key)
    if not path:
        return None, None
    verses = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        m = re.match(r"\*\*(\d+):(\d+)\*\* (.*)", line)
        if m:
            verses[(int(m.group(1)), int(m.group(2)))] = m.group(3)
    return path, verses


def parse_refs(ref):
    """'Matthew 9:13; 12:7' -> [('Matthew', 9, 13, 13), ('Matthew', 12, 7, 7)]"""
    out = []
    book = None
    for part in ref.split(";"):
        part = part.strip()
        m = REF_RE.match(part)
        if m:
            book = m.group(1).strip()
            ch, v1 = int(m.group(2)), int(m.group(3))
            v2 = int(m.group(4)) if m.group(4) else v1
        else:
            m2 = re.match(r"^\s*(\d+):(\d+)(?:-(\d+))?\s*$", part)
            if not (m2 and book):
                raise SystemExit(f"Cannot parse reference: {ref!r}")
            ch, v1 = int(m2.group(1)), int(m2.group(2))
            v2 = int(m2.group(3)) if m2.group(3) else v1
        out.append((book, ch, v1, v2))
    return out


def resolve_scripture(src, problems):
    passages = []
    phrase_hit = False
    for book, ch, v1, v2 in parse_refs(src["ref"]):
        path, verses = load_book(book)
        if not verses:
            problems.append(f"{src['ref']}: no KJV file for {book}")
            return {"status": "not-held", "statusText": "NOT YET HELD", "passages": []}
        lines = []
        for v in range(v1, v2 + 1):
            txt = verses.get((ch, v))
            if txt is None:
                problems.append(f"{src['ref']}: {book} {ch}:{v} not in file")
                continue
            if "phrase" in src and norm(src["phrase"]) in norm(txt):
                phrase_hit = True
            lines.append({"n": f"{ch}:{v}", "text": txt})
        # Three verses either side, so the reader pane shows the line in its paragraph.
        before = [{"n": f"{ch}:{v}", "text": verses[(ch, v)]} for v in range(max(1, v1 - 3), v1) if (ch, v) in verses]
        after = [{"n": f"{ch}:{v}", "text": verses[(ch, v)]} for v in range(v2 + 1, v2 + 4) if (ch, v) in verses]
        passages.append({"book": book, "label": f"{book} {ch}:{v1}" + (f"-{v2}" if v2 != v1 else ""),
                         "file": str(path.relative_to(ROOT)), "verses": lines, "before": before, "after": after})
    if "phrase" in src and not phrase_hit:
        problems.append(f"{src['ref']}: phrase {src['phrase']!r} not found in the cited verses")
    return {"status": "held", "statusText": "HELD · KJV", "passages": passages,
            "open": REPO_URL + passages[0]["file"] if passages else None}


def resolve_repo(src, problems):
    path = ROOT / src["path"]
    if not path.exists():
        problems.append(f"{src.get('title')}: missing file {src['path']}")
        return {"status": "not-held", "statusText": "FILE MISSING", "passages": []}
    text = path.read_text(encoding="utf-8")
    snippet = None
    if "phrase" in src:
        flat = re.sub(r"\s+", " ", text)
        # norm() drops characters, so keep, for each character it keeps, where
        # that character sits in the flattened text: the window and the
        # highlight then land on the phrase itself, not a few hundred
        # characters off in a long file.
        kept, where = [], []
        for k, ch in enumerate(flat.lower().replace("’", "'")):
            if re.match(r"[a-z0-9 ]", ch):
                kept.append(ch); where.append(k)
        i = "".join(kept).find(norm(src["phrase"]))
        if i < 0:
            problems.append(f"{src.get('title')}: phrase {src['phrase']!r} not found in {src['path']}")
        else:
            start, end = where[i], where[i + len(norm(src["phrase"])) - 1] + 1
            lo = max(0, start - 600)
            hi = min(len(flat), end + 600)
            body = flat[lo:hi]
            lead = len(body) - len(body.lstrip())
            body = body.strip()
            pre = "…" if lo > 0 else ""
            snippet = pre + body + ("…" if hi < len(flat) else "")
            mark = [len(pre) + start - lo - lead, len(pre) + end - lo - lead]
    return {"status": "held", "statusText": "HELD", "snippet": snippet,
            **({"mark": mark} if snippet else {}),
            "open": REPO_URL + src["path"]}


def thesis_places():
    """Where each card sits in the thesis: card slug -> {level, page, title}.
    POSITIONS.md is the one place that says it (the first topic that names the
    card), and thesis.html gives the page's title."""
    pages = dict(re.findall(r"^P\['([a-z-]+)'\] = \{ level:'[^']*', title:'([^']*)'", (ROOT / "site" / "src" / "thesis.html").read_text(encoding="utf-8"), re.M))
    places = {}
    for block in re.split(r"^## ", (ROOT / "POSITIONS.md").read_text(encoding="utf-8"), flags=re.M)[1:]:
        f = dict(re.findall(r"^- (status|level|thesis): *(.+)$", block, re.M))
        if f.get("status", "").startswith("card ") and f.get("level"):
            page = f.get("thesis", "")
            places.setdefault(f["status"].split()[1], {"level": f["level"], "page": page, "title": pages.get(page, "")})
    return places


THESIS_PLACES = None


def build_card(card, problems):
    global THESIS_PLACES
    if THESIS_PLACES is None:
        THESIS_PLACES = thesis_places()
    out = dict(card)
    if card["slug"] in THESIS_PLACES:
        out["thesis"] = THESIS_PLACES[card["slug"]]
    else:
        problems.append(f"{card['slug']}: no topic in POSITIONS.md places this card in the thesis")
    out["sources"] = []
    for src in card["sources"]:
        s = dict(src)
        if "ref" in src:
            s.update(resolve_scripture(src, problems))
            s["title"] = s.get("title") or src["ref"]
        elif "path" in src:
            s.update(resolve_repo(src, problems))
        else:
            # A work whose edition says "copyrighted" can be cited but never held here.
            free = "copyrighted" not in src.get("edition", "").lower()
            s.update({"status": "not-held", "statusText": "NOT YET HELD · " + ("public domain" if free else "copyrighted"), "passages": []})
        out["sources"].append(s)
    # Words in the finding that open the sources behind them. Each link names
    # sources on this card (a scripture ref, or a file source's title); the build
    # refuses a link whose words aren't in the finding exactly once, or whose
    # source isn't held, so a tap can only ever open text we actually hold.
    links = []
    for ln in card.get("findingLinks", []):
        words = ln["words"]
        if card["finding"].count(words) != 1:
            problems.append(f"{card['slug']}: finding link {words!r} must appear exactly once in the finding")
            continue
        idx = []
        for name in ln["sources"]:
            hits = [i for i, s in enumerate(out["sources"]) if name in (s.get("ref"), s.get("title"))]
            if not hits:
                problems.append(f"{card['slug']}: finding link {words!r} names {name!r}, not a source on this card")
            elif out["sources"][hits[0]]["status"] != "held":
                problems.append(f"{card['slug']}: finding link {words!r} points at {name!r}, which is not held")
            else:
                idx.append(hits[0])
        if idx:
            links.append({"words": words, "src": idx})
    out["findingLinks"] = links
    out["cardUrl"] = REPO_URL + card["card"]
    for g in out.get("goDeeper", []):
        if not (ROOT / g["path"]).exists():
            problems.append(f"{card['slug']}: go-deeper path missing {g['path']}")
        g["url"] = REPO_URL + g["path"]
        g["local"] = "research/" + g["path"]  # copied into the site, so it opens in the reader
    return out


ARCHIVE = ROOT / "podcast-archive"
TS_RE = re.compile(r"\*\*\[(\d{1,2}:)?(\d{1,2}):(\d{2})\]\*\*")
YT_RE = re.compile(r"https://www\.youtube\.com/watch\?v=[A-Za-z0-9_-]+")


def pointer_file(key):
    if key.startswith("kam-"):
        pat = ARCHIVE / "kameron-waters"; n = key[4:]
    elif key.startswith("tabor-"):
        pat = ARCHIVE / "dr-tabor"; n = key[6:]
    else:
        pat = ARCHIVE / "the-jesus-way"; n = key
    hits = sorted(pat.glob(f"{n}-*.md"))
    return hits[0] if hits else None


def resolve_pointer(ptr, problems):
    path = pointer_file(ptr["file"])
    out = {"key": ptr["file"], "phrase": ptr["phrase"]}
    if not path:
        problems.append(f"objection pointer {ptr['file']}: no transcript file")
        return out
    text = path.read_text(encoding="utf-8")
    out["path"] = str(path.relative_to(ROOT))
    out["open"] = REPO_URL + out["path"]
    yt = YT_RE.search(text)
    i = norm(text).find(norm(ptr["phrase"]))
    if i < 0:
        problems.append(f"objection pointer {ptr['file']}: phrase {ptr['phrase']!r} not found")
        return out
    # norm() keeps length only roughly; locate via a case-insensitive raw search instead
    j = text.lower().find(ptr["phrase"].lower().replace("\u2019", "'"))
    if j < 0:
        j = i
    last = None
    for m in TS_RE.finditer(text[:j]):
        last = m
    if last:
        h = int(last.group(1)[:-1]) if last.group(1) else 0
        mm, ss = int(last.group(2)), int(last.group(3))
        secs = h * 3600 + mm * 60 + ss
        out["timestamp"] = (f"{h}:{mm:02d}:{ss:02d}" if h else f"{mm}:{ss:02d}")
        out["label"] = f"{ptr['file']} @ {out['timestamp']}"
        if yt:
            out["video"] = yt.group(0) + f"&t={secs}s"
    return out


def build_objections(cards, problems):
    data = json.loads((SITE / "data" / "objections.json").read_text(encoding="utf-8"))
    rows = []
    for o in data["objections"]:
        r = dict(o)
        r["id"] = f"b{o['id']}"
        r["kind"] = "raised"
        r["pointers"] = [resolve_pointer(pt, problems) for pt in o.get("pointers", [])]
        if o.get("brief"):
            r["briefText"] = data["briefs"][o["brief"]]
        rows.append(r)
    # The prepared objections: every AGAINST pin on every card, in the words the card uses.
    for c in cards:
        for i, src in enumerate(c["sources"]):
            if src.get("side") != "against":
                continue
            note = src.get("note", "")
            m = re.match(r"\s*[\u201c\"](.+?)[\u201d\"]", note)
            if m:
                text = m.group(1)
            else:
                first = re.split(r"(?<=[.!?])\s", note.strip(), maxsplit=1)[0] if note.strip() else ""
                text = f"{src.get('title') or src.get('ref')}: {first}" if first else (src.get("title") or src.get("ref"))
            rows.append({"id": f"p-{c['slug']}-{i}", "kind": "prepared", "cluster": c["drawer"],
                         "objection": text, "who": "prepared on the card", "card": c["slug"], "sourceIndex": i,
                         "answer": note[m.end():].strip() if m else note, "status": "PREPARED",
                         "source": src.get("title") or src.get("ref")})
    return {"objections": rows, "briefs": data["briefs"]}


def main():
    check_only = "--check" in sys.argv
    problems = []
    cards = []
    for p in sorted(CARDS.glob("*.json")):
        card = json.loads(p.read_text(encoding="utf-8"))
        cards.append(build_card(card, problems))
    obj = build_objections(cards, problems)
    raised = sum(1 for o in obj["objections"] if o["kind"] == "raised")
    prepared = len(obj["objections"]) - raised
    print(f"{raised} objections raised by critics, {prepared} prepared on the cards")
    held = sum(1 for c in cards for s in c["sources"] if s["status"] == "held")
    total = sum(len(c["sources"]) for c in cards)
    print(f"{len(cards)} cards, {total} sources, {held} held in repo, {total - held} not yet held")
    if problems:
        print("\nPROBLEMS (the build will not publish a citation it can't find):")
        for pr in problems:
            print("  -", pr)
        sys.exit(1)
    if check_only:
        return
    DIST.mkdir(parents=True, exist_ok=True)
    for name in ("index.html", "app.js", "styles.css", "favicon.svg", "favicon-room.svg", "apple-touch-icon.png", "apple-touch-icon-room.png", "og.png",
                 "canvas.html", "thesis.html", "flyers.html", "flyer-thesis.pdf", "flyer-thumb.png", "flyer-thesis-thumb.png", "canvas.css", "canvas.js", "desk-door.js", "street.css", "skin.js", "flyer.pdf",
                 *sorted(f.name for f in (SITE / "src").glob("share-*.png")), *sorted(f.name for f in (SITE / "src").glob("post-*.html"))):
        shutil.copy(SITE / "src" / name, DIST / name)
    # The go-deeper files, copied as they are, so a card's GO DEEPER opens
    # them on the site instead of sending the reader to GitHub.
    for c in cards:
        for g in c.get("goDeeper", []):
            dest = DIST / g["local"]
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy(ROOT / g["path"], dest)
    settings = json.loads((SITE / "data" / "settings.json").read_text(encoding="utf-8"))
    settings = {k: v for k, v in settings.items() if not k.startswith("_")}
    desk, desk_warnings = desk_links.build(cards, BOOK_FILES, load_book, ALIASES, REPO_URL, ROOT, resolve_pointer)
    # Boards a search can bring up: prepared desks that name the questions they answer.
    boards = [{"slug": d["slug"], "title": d["title"], "subtitle": d["subtitle"], "asks": d["asks"]}
              for d in desk["desks"] if d.get("asks")]
    (DIST / "data.json").write_text(json.dumps({"cards": cards, "repo": REPO_URL, "kjvHeld": bool(BOOK_FILES), "settings": settings,
                                                "objections": obj["objections"], "briefs": obj["briefs"], "boards": boards},
                                               ensure_ascii=False, indent=1),
                                    encoding="utf-8")
    (DIST / "desk.json").write_text(json.dumps(desk, ensure_ascii=False), encoding="utf-8")
    print(f"desk: {len(desk['verses'])} verse references held, {len(desk['docs'])} go-deeper files"
          + (f", {len(desk_warnings)} references not in the KJV file (no desk card made):" if desk_warnings else ""))
    for w in desk_warnings:
        print("  -", w)
    (DIST / ".nojekyll").write_text("")
    print(f"wrote {DIST}")


if __name__ == "__main__":
    main()
