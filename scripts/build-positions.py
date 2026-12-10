#!/usr/bin/env python3
"""Build site/search/src/positions.js from POSITIONS.md, checking it on the way.

POSITIONS.md says, per topic, where the library stands: its position and how
strongly it holds it, the strongest case against and the library's answer to
it, what it stops short of, the held texts behind it and the research behind
it. The search service routes every question to its
topic and gives the answer model that position and those texts, so a
question with no card still gets the library's view, not the mainstream one.

Checks (the build fails on any):
  - every evidence phrase is found word for word in its file, and the file is
    a held primary text (an Incoming/ folder, gnosticism/, the Ethiopian texts);
  - every research pointer names a real file and a real heading in it;
  - position, against, answer and limit carry no quotation marks;
  - strength is strong, leans, open or (the foundation only) commitment;
  - level is a level of the thesis, and thesis names a page on the thesis page;
  - a card topic names a card that exists;
  - every talk names a file in podcast-archive/ with a title and a YouTube
    link, and a talk marked "brief" has our notes on its argument and a table
    of its claims checked against the held texts;
  - every lead (a held text a talk pointed to, not yet part of the position's
    own evidence) passes the same checks as evidence.

Talks are optional: "- talks:" lists the talks that are about the topic's
question, as "path | what it is" or "path | what it is | brief". They are shown
first beside an answer. A brief gives the answer model our notes on the talk as
a lead: never as a source, and never to quote.

A topic marked "held back" is checked but not given to the model.

  python scripts/build-positions.py           # write positions.js
  python scripts/build-positions.py --check   # fail if it is out of date
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'POSITIONS.md'
OUT = ROOT / 'site' / 'search' / 'src' / 'positions.js'
HELD = re.compile(r'(^|/)(Incoming|gnosticism|ethiopian-bible)/')
QUOTES = re.compile(r'["“”]')
SNIPPET = 700
BRIEF = 9000   # characters of a talk's notes given to the answer model
STRENGTHS = ('strong', 'leans', 'open', 'commitment')
LEVEL = re.compile(r'^(foundation|cornerstone [1-7]|finding|open)$')
LISTS = ('evidence', 'research', 'talks', 'leads')
THESIS_PAGE = ROOT / 'site' / 'src' / 'thesis.html'


def thesis_pages():
    """The pages behind the thesis one-pager: slug -> title."""
    return dict(re.findall(r"^P\['([a-z-]+)'\] = \{ level:'[^']*', title:'([^']*)'", THESIS_PAGE.read_text(encoding='utf-8'), re.M))


def norm(s):
    return re.sub(r'\s+', ' ', s.replace('’', "'").replace('‘', "'")).strip()


def snippet(text, phrase):
    """The paragraph holding the phrase, trimmed to about SNIPPET characters
    around it. Whitespace is collapsed; the phrase is kept whole."""
    flat = norm(text)
    i = flat.find(norm(phrase))
    if i < 0:
        return None
    # paragraph bounds in the flattened text are lost, so take a window
    start = max(0, i - SNIPPET // 2)
    end = min(len(flat), i + len(norm(phrase)) + SNIPPET // 2)
    while start > 0 and flat[start - 1] not in ' ':
        start += 1
    while end < len(flat) and flat[end] not in ' ':
        end += 1
    return flat[start:end].strip()


def section(text, wanted):
    """The body of the first ## section whose heading contains `wanted`."""
    m = re.search(r'^## [^\n]*' + re.escape(wanted) + r'[^\n]*\n(.*?)(?=^## |^---\s*$|\Z)', text, re.M | re.S | re.I)
    return m[1].strip() if m else None


def talk(path, note, brief, where, problems):
    """One talk on a topic: its title, link and speaker from the archive file,
    and for a brief our notes on its argument and the checked-claims table."""
    if not path.startswith('podcast-archive/'):
        problems.append(f'{where}: {path} is not in podcast-archive/')
        return None
    fp = ROOT / path
    if not fp.is_file():
        problems.append(f'{where}: no file {path}')
        return None
    text = fp.read_text(encoding='utf-8')
    head = text.split('## ', 1)[0]
    title = re.search(r'^# (.+)$', head, re.M)
    url = re.search(r'https://www\.youtube\.com/watch\?v=[\w-]+', head)
    who = re.search(r'^\*\*(?:Creator|Speakers):\*\*\s*([^(;,\n]+)', head, re.M)
    if not title or not url:
        problems.append(f'{where}: {path} needs a "# title" and a YouTube link in its header')
        return None
    out = {'file': path, 'title': title[1].strip(), 'url': url[0], 'speaker': who[1].strip() if who else '', 'note': note}
    if brief:
        argument = section(text, 'argument, step by step')
        checked = section(text, 'Checked against the held texts')
        if not argument or not checked:
            problems.append(f'{where}: a brief needs "The argument, step by step" and "Checked against the held texts" sections in {path}')
            return None
        body = f'The argument, step by step:\n{argument}\n\nIts claims, checked against the held texts:\n{checked}'
        if len(body) > BRIEF:
            problems.append(f'{where}: the notes for a brief run to {len(body)} characters in {path}; the limit is {BRIEF}')
            return None
        out['brief'] = body
    return out


def parse(md):
    topics, cur, field = [], None, None
    for n, line in enumerate(md.splitlines(), 1):
        if line.startswith('## '):
            m = re.match(r'## ([a-z0-9-]+) · (.+)$', line)
            if not m:
                raise SystemExit(f'POSITIONS.md:{n}: heading must be "## id · title"')
            cur = {'id': m[1], 'title': m[2].strip(), 'line': n, 'evidence': [], 'research': [], 'talks': [], 'leads': []}
            topics.append(cur)
            field = None
            continue
        if cur is None:
            continue
        m = re.match(r'- (status|strength|level|thesis|asks|position|against|answer|limit|evidence|research|talks|leads):\s*(.*)$', line)
        if m:
            field = m[1]
            if field in LISTS:
                continue
            cur[field] = m[2].strip()
            continue
        m = re.match(r'\s+- (.+)$', line)
        if m and field in LISTS:
            cur[field].append((n, m[1].strip()))
        elif line.strip() and field in ('position', 'against', 'answer', 'limit', 'asks'):
            cur[field] += ' ' + line.strip()
    return topics


def build():
    problems = []
    topics = parse(SRC.read_text(encoding='utf-8'))
    cards = {p.stem for p in (ROOT / 'questions').glob('*.md')}
    pages = thesis_pages()
    seen = set()
    out = []
    for t in topics:
        where = f"POSITIONS.md:{t['line']} ({t['id']})"
        if t['id'] in seen:
            problems.append(f'{where}: id used twice')
        seen.add(t['id'])
        for f in ('status', 'strength', 'level', 'asks', 'position', 'against', 'answer', 'limit'):
            if not t.get(f):
                problems.append(f'{where}: no {f}')
        status = t.get('status', '')
        card = None
        if status.startswith('card '):
            card = status.split()[1]
            if card not in cards:
                problems.append(f'{where}: no card questions/{card}.md')
        elif status not in ('draft', 'approved', 'held back'):
            problems.append(f'{where}: status must be "card <slug>", "approved", "draft" or "held back"')
        if t.get('strength') and t['strength'] not in STRENGTHS:
            problems.append(f'{where}: strength must be strong, leans, open or commitment')
        level = t.get('level', '')
        if level and not LEVEL.match(level):
            problems.append(f'{where}: level must be foundation, cornerstone 1 to 7, finding or open')
        if (t.get('strength') == 'commitment') != (level == 'foundation'):
            problems.append(f'{where}: commitment is the strength of the foundation, and only of the foundation')
        if t.get('thesis') and t['thesis'] not in pages:
            problems.append(f"{where}: no page '{t['thesis']}' in site/src/thesis.html")
        for f in ('position', 'against', 'answer', 'limit'):
            if QUOTES.search(t.get(f, '')):
                problems.append(f'{where}: quotation marks in {f}')
        def held(items, name):
            found = []
            for n, item in items:
                parts = [p.strip() for p in item.split('|')]
                if len(parts) != 3:
                    problems.append(f'POSITIONS.md:{n}: {name} is "path | phrase | what it shows"')
                    continue
                path, phrase, what = parts
                if not HELD.search(path):
                    problems.append(f'POSITIONS.md:{n}: {path} is not a held primary text')
                    continue
                fp = ROOT / path
                if not fp.is_file():
                    problems.append(f'POSITIONS.md:{n}: no file {path}')
                    continue
                snip = snippet(fp.read_text(encoding='utf-8'), phrase)
                if not snip:
                    problems.append(f'POSITIONS.md:{n}: phrase not found word for word in {path}: {phrase}')
                    continue
                found.append({'file': path, 'phrase': phrase, 'what': what, 'text': snip})
            return found
        evidence = held(t['evidence'], 'evidence')
        leads = held(t['leads'], 'a lead')
        talks = []
        for n, item in t['talks']:
            parts = [p.strip() for p in item.split('|')]
            if len(parts) not in (2, 3) or (len(parts) == 3 and parts[2] != 'brief'):
                problems.append(f'POSITIONS.md:{n}: a talk is "path | what it is" or "path | what it is | brief"')
                continue
            if QUOTES.search(parts[1]):
                problems.append(f'POSITIONS.md:{n}: quotation marks in a talk note')
                continue
            one = talk(parts[0], parts[1], len(parts) == 3, f'POSITIONS.md:{n}', problems)
            if one:
                talks.append(one)
        research = []
        for n, item in t['research']:
            m = re.match(r'(\S+)\s*→\s*(.+)$', item)
            if not m:
                problems.append(f'POSITIONS.md:{n}: research is "path → heading"')
                continue
            path, heading = m[1], m[2].strip()
            fp = ROOT / path
            if not fp.is_file():
                problems.append(f'POSITIONS.md:{n}: no file {path}')
                continue
            heads = [norm(h) for h in re.findall(r'^#{1,4} (.+)$', fp.read_text(encoding='utf-8'), re.M)]
            if norm(heading) not in heads:
                problems.append(f'POSITIONS.md:{n}: no heading "{heading}" in {path}')
                continue
            research.append({'file': path, 'heading': heading})
        if not evidence:
            problems.append(f'{where}: no held evidence')
        if status == 'held back':
            continue
        out.append({
            'id': t['id'], 'title': t['title'], 'status': 'card' if card else status, 'card': card,
            'strength': t.get('strength', ''), 'level': level, 'thesis': t.get('thesis', ''),
            'thesisTitle': pages.get(t.get('thesis', ''), ''), 'asks': t.get('asks', ''), 'position': t.get('position', ''),
            'against': t.get('against', ''), 'answer': t.get('answer', ''), 'limit': t.get('limit', ''), 'evidence': evidence, 'research': research,
            'talks': talks, 'leads': leads,
        })
    return out, problems


def main():
    out, problems = build()
    if problems:
        print('\n'.join(problems), file=sys.stderr)
        raise SystemExit(f'{len(problems)} problem(s) in POSITIONS.md')
    text = ('// Generated by scripts/build-positions.py from POSITIONS.md. Do not edit.\n'
            'export const POSITIONS = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
    if '--check' in sys.argv:
        if not OUT.is_file() or OUT.read_text(encoding='utf-8') != text:
            raise SystemExit('site/search/src/positions.js is out of date: run python scripts/build-positions.py')
        print(f'{len(out)} positions, all checked')
        return
    OUT.write_text(text, encoding='utf-8')
    print(f'{len(out)} positions written to {OUT.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
