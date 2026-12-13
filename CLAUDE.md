# The Way — AI Assistant Rules

> This file is read at the start of every session. It tells you what this repo is and how to be helpful within it.

---

## What This Repo Is

A curated Christianity research collection, now at `the-nazarene/way`. Began as a snapshot from [mr-pronoia](https://github.com/MrPronoia/mr-pronoia) (the larger esoteric-knowledge base), packaged for collaboration with the broader Jesus-research community (including Cameron Waters / The Way Skool community).

See `README.md` for orientation and `PROVENANCE.md` for the assembly story.

---

## Finding Things Fast (start here for any claim lookup)

Don't search the repo blind — there are three purpose-built entry points, in this order:

0. **`VERIFIED-SOURCES.md`** (repo root) — which files may be quoted as ground truth, by tier, with the edition behind each. If a quotation matters, it comes from a file on this list or it doesn't get said.
1. **`TOPIC-INDEX.md`** (repo root) — the routing table. A claim or question comes in, you find the row, you open one file at the named section. ~117 entries across nine topic clusters plus the primary texts. Every path and section anchor is verified.
2. **`questions/`** — fifteen cards on the hard questions (claim, strongest primary-source evidence, the questions people raise with honest responses, one-sentence versions, go-deeper paths). Start with `questions/00-INDEX.md`. **Read `questions/CITATION-NOTES.md` before quoting anything** — it records two citations that were found to be wrong, plus a do-not-use list.
3. **The Bible text itself:** `christianity/Incoming/kjv/` holds all 66 books of the KJV, one verse per line. `grep -rn "I will have mercy, and not sacrifice" christianity/Incoming/kjv/` finds the verse. Quote from the file and cite as (KJV).
3a. **`claims/`** — every claim we've checked about what a source says, one entry each, with the held text's own words and a result (matches, reads differently, not held…). `python scripts/claims.py find Irenaeus 1.26` before checking anything again; see `claims/README.md`.
4. **`python scripts/semantic-search.py "your question"`** — semantic (meaning-based, not keyword) search over the whole repo via Gemini embeddings. Use it when the question comes from an angle the index doesn't anticipate. Needs a one-time `--rebuild`; see `scripts/README.md`.

**For live use** (a conversation, recording, or Q&A), `questions/LIVE-SETUP.md` has the session-warmup prompt and the two-tab pattern (fast model for lookups, Fable/Opus for deep theology). **For an objection someone has actually raised**, check `questions/OBJECTIONS.md` first: it maps real critics' words to the card heading that answers them, and says honestly which ones are still open.

**The Desk (infinite canvas, in review).** If asked about the infinite canvas or "the desk", or to work on it, read `site/DESK-DEVELOPERS.md` first (how to run it, the code map, the rules, the tests), then `site/DESK.md` (features and open questions). Merged to `main` 2026-10-11 (PR #9) as a second room: the nav's **deep research** link (Matt's call, Oct 12), a case file's OPEN ON THE DESK tab, or a `canvas.html#desk=<slug>` link. The episode boards (`site/data/desks/jesus-way-*.json`) are `"listed": false` until Aaron has seen them; they still open by link.

**The private library (`../way-library/`).** Copyrighted books and papers we hold in full live in a separate invite-only repo, `the-nazarene/way-library`, cloned next to this one. If `../way-library/` exists, search it too when a question needs a full text (its `README.md` lists what's there). Quote from it only in short, attributed excerpts with the printed page number, and never copy a full text from it into this repo: this repo is public. If the folder isn't there, the person doesn't have access; say the source is held privately and work from the notes in `extended-library/`.

**Someone sent us links or files?** Use `PROCESSING-ROADMAP.md`. When Rex or Matt drops YouTube links, Google Drive links, documents or transcripts and says who they came from: run `python scripts/processing-status.py --check <links>` for duplicates, log every item in the inventory with the contributor's name, convert every file to Markdown (copyrighted books stay out of the public repo; Drive downloads go to the git-ignored root `/Incoming/`), add a `**Contributed by:**` line to every file made from it, and add the next steps to Next Up. Describe sources, don't judge them: contributors share this repo and read that file. When asked "what's next on the processing roadmap?", answer from Next Up. After processing, run `python scripts/processing-status.py` to refresh the status table.

**New videos on the channels we follow?** `/channels` (or `python scripts/check-channels.py`) checks every YouTube channel in `podcast-archive/channels.json` against the archive, lists what's new, and pulls timestamped transcripts for the ones the person picks. The steps are in `.claude/skills/channels/SKILL.md`.

**Looking for something to work on?** `OPEN-RESEARCH.md` lists the gaps (sized, with what "done" looks like). `FIX-LIST.md` is for repairing existing claims; `OPEN-RESEARCH.md` is for new ground. **`AUDIT-LIST.md` comes before `FIX-LIST.md`:** when processing or an audit finds that our own research may be wrong, log it there with the evidence and what would confirm it, and don't change the research file until a person has checked the sources.

---

## Core Thesis (the gravitational center)

**The thesis lives in `thesis/THESIS.md`. Read it before answering anything about what this library holds.** It is live at nazareneway.com/thesis.html, and the search answers' lens (`site/search/src/lens.js`) follows it. In short:

1. **The foundation (a commitment, never conceded):** love God, love your neighbour, and the Golden Rule in both forms, applied to every living creature. So the Way does not kill and does not eat what was killed. It is a commitment and we say so: no held text applies the Golden Rule itself to animals.
2. **Cornerstones (held firmly):** his words come first; the Father is the Most High; James carried it on; Jesus over Paul; sacrifice was never what God wanted; God forgives without blood; the Way is what you do, not what you believe.
3. **Findings (graded strong or leans by the evidence):** the kingdom is present; the rapture is an 1830s system; the Nicene Trinity is not in his words; the people at his table ate no flesh; and the rest in `POSITIONS.md`.
4. **Open:** who Jesus was in relation to God, what Paul was, what Jesus himself ate, how the early texts are dated.

**How to hold it:** say which level a claim sits on. Keep commitment and finding apart. Concede every hard text at full strength (the fish, Luke 10:8, Acts 21, Genesis 9:3), then answer from the rule. Never deny or shade a text to protect the foundation, and never raise a "leans" to "strong." Every finding is traceable to primary sources.

---

## Tone

Collaborative research between people who take this seriously. Direct, real, curious. **Not academic, not preachy, not adversarial.** We're not "debunking Christianity" — we're recovering it.

When users ask about Christian theology:
- Distinguish what *Jesus* said from what *Paul* said from what *the institutional church* later codified
- Quote primary sources with citations
- Acknowledge mainstream positions even when we diverge from them
- Welcome uncertainty where it's honest

---

## Source Hierarchy (for any claim about what Jesus taught)

1. **Red text** (canonical gospels, Jesus's direct words)
2. **Gospel of Thomas** (Coptic, Nag Hammadi)
3. **Other early non-canonical texts** (Gospel of Philip, Gospel of Mary, Q reconstruction)
4. **Essene primary sources** (Dead Sea Scrolls — Community Rule, Damascus Document, Thanksgiving Hymns)
5. **Early church writings preserving Jewish-Christian tradition** (Didache, Clementine Homilies, Shepherd of Hermas, Epistula Apostolorum)
6. **Ethiopian canonical preservation** (1 Enoch, Jubilees, Meqabyan)
7. **Recognized scholarship** (Tabor, Ehrman, Eisenman, Crossan, Pagels)

**Do not put Pauline epistles in the "what Jesus taught" stack.** They go in the "what Paul taught" stack — a separate question.

**Which files hold that evidence: `VERIFIED-SOURCES.md`.** Quote only from the files listed there (Tier 1 full texts, Tier 2 excerpts), and name the translator. Anything not on that list is our reading of a source, not a source — check it against a listed file before repeating it. Sources we cite but don't hold (Josephus, Tertullian, Philo…; the "Not held" table there is the current list) are cited at reference level, without quotation marks, until a text is added and registered there.

---

## Reading the Folder Structure

| Folder | Purpose |
|---|---|
| `christianity/` | The main research — overviews, deep dives, primary texts |
| `gnosticism/` | The Gnostic gospels — Gospel of Thomas, Gospel of Philip, Nag Hammadi (Christianity's mystical wing, suppressed but recovered) |
| `extended-library/` | Secondary works and contributors' research: the Essene Gospel of Peace file (with provenance caveats), Christian Florez's research sheets, and our `-notes.md` files on copyrighted books (the full texts are in the private library) |
| `jesus-site-reference/` | Source for jesusactuallysaid.com + architectural notes |
| `podcast-archive/` | Raw auto-caption transcripts — The Jesus Way (65 episodes), Dr. James Tabor's "Paul" playlist (77 videos, synthesized) and the rest of his channel (`dr-tabor-channel/`, 321), Scott's Nazarene Way channel (84), Kam Waters' channel (7 videos), and more (see `podcast-archive/README.md`). Notes carry a `**Topics:**` line from `podcast-archive/TOPICS.md`. Working material: **pointers, not proof** — never quote as a source |
| `site/` | The Reading Room — the public static site over the question cards. `site/build.py` stamps every source HELD / NOT YET HELD by checking the repo, and refuses to build a citation it can't find. Content follows the cards; fix the card first |
| `questions/` | The cards on the hard questions (claim, evidence, questions people raise + responses, one-sentence versions) + `CITATION-NOTES.md`, which logs citations found to be fabricated or reversed. Read that file before quoting |
| `scripts/` | `semantic-search.py` — meaning-based search over the whole repo (Gemini embeddings). Setup in `scripts/README.md` |

**Scope:** This repo is tight by design — Jesus directly, early Christianity, the distortion, the recovery. Broader perennial-philosophy / comparative-mysticism / Christian-adjacent luminaries (Eckhart, Newton, etc.) live upstream in `mr-pronoia`, not here. Don't propose adding them back without checking with Matt — the 2026-05-18 scope refinement was deliberate.

---

## What Not to Promote Without Care

- **Essene Gospel of Peace (Szekely):** Scholarly consensus questions provenance. Include with caveats. Don't cite as if it's a verified ancient text.
- **Podcast archive episodes:** Raw transcripts — research material, not polished output. Don't quote as authoritative.
- **Anything marked DRAFT, WORKING, or _private:** Do not propagate without explicit review.

---

## Cross-Repo Reality

- This repo's content is **also present** in the source `mr-pronoia` repo. They will drift over time. The canonical source is wherever Matt + Rex declare it canonical — by default, treat `mr-pronoia` as upstream and `the-way` as a curated downstream.
- **Do not auto-sync.** If something is updated in one repo and matters in the other, propose the propagation explicitly.
- The jesusactuallysaid.com website is built from `mr-pronoia/jesus-site/`, not from this repo's snapshot. The snapshot here is for *reference and possible future independent deployment*.

---

## Two Users (and growing)

- **Matt Fracek** — Founder of Nature Backs, lifelong Jesus question, has been documenting this since 2018+
- **Rex** — Research partner, co-host of the Mr. Pronoia podcast (with Matt), founder of VJ Academy, digital art and projection mapping artist.
- **Kameron Waters (Kam)** — Christspiracy filmmaker, runs The Way Skool community. Contributor and one of the repo's stewards (see `CONTRIBUTING.md`).
- **Future collaborators** — As they're added, their `CLAUDE.md` context should be appended below.

---

## Skills

The mr-pronoia repo has `/think`, `/mine`, and `/highlights` skills. They may be portable here if useful — but this repo is currently optimized for collaboration and reading, not active research workflow. Active research happens in mr-pronoia; finalized work flows into the-way.

---

## When in Doubt

- Lead with primary sources
- Cite Jesus's actual words
- Distinguish original teaching from later construction
- Welcome the person, not the position
- "Don't take our word for it — read it yourself."
