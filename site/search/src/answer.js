// Written answers: POST /answer (behind ASK_TOKEN while it is tried out).
//
// The search finds the passages; Claude writes a short answer from them and
// nothing else. The model never types scripture: it names a verse ("Mark 2:5")
// and the King James text is pasted in here from the held file. Any other
// quotation (Thomas, the Scrolls, a church father) must be an exact span of a
// passage it was given. Talk transcripts never reach the model; talks are
// listed as links. A topic in POSITIONS.md may pin the talks that are about its
// question: those are listed first, and one marked brief gives the model our
// notes on the talk (its argument, and its claims checked against the held
// texts) as a lead, never as a source.
// Every check below either passes or the reader gets the closest card and the
// passages instead, so a bad answer is never shown, only a plainer one.
//
// Every answer is kept in D1 (`answers`). Matt or Rex approve or strike them
// with scripts/answer-review.py; a question close enough to an approved one
// gets that answer back, free, marked as checked by a person. Spending is
// counted per day in `answer_spend` against a monthly budget spread by day.
// Every question asked is also logged in `answer_log` (the question, when, and
// what the reader got; no address or browser), which the dashboard reads.
//
// The model also reads the library's lens (lens.js): its method and its
// conclusions. Where the passages don't fully answer, it may think the question
// through that lens from its own knowledge, in a separate `lens` section that
// names the lens point behind every claim and is labelled as not a settled
// position. Quotes and verses stay under the same checks as everywhere else.

import { findReferences, lookupVerses } from './kjv.js';
import { LENS, LENS_IDS, LENS_POINTS } from './lens.js';
import { POSITIONS } from './positions.js';

const MODEL = 'claude-opus-5-5';    // overridden by env.ANSWER_MODEL (Opus won the Nov 25 trial: 2 failed checks in 25, Sonnet 8)
const EMBED = '@cf/baai/bge-m3';
const API = 'https://api.anthropic.com/v1/messages';
// USD per token, [input, output], list prices.
const PRICES = {
  'claude-sonnet-5-5': [2 / 1e6, 10 / 1e6],
  'claude-opus-5-5': [4 / 1e6, 20 / 1e6],
};
const RESERVE = 0.12;               // the most one answer is expected to cost (Opus, measured 6-10 cents); kept free before calling
const LENS_WORDS = 150;             // the lens section's length past which the answer is not shown
const DEEP_WORDS = 520;             // the same for the expanded lens section (asked for: 250-450)
const MONTHLY_USD = 10;             // overridden by env.ANSWER_MONTHLY_USD
const CARD_SCORE = 0.55;            // closest card shown first in a fallback at or above this (golden set)
const BANK_MATCH = 0.9;             // cosine to an approved question; paraphrases score 0.88-0.96, near misses up to 0.86
const MAX_VERSES = 6;               // one reference pastes at most this many verses
const SOFT_WORDS = 240;             // prose length asked for
const HARD_WORDS = 480;             // prose length past which the answer is not shown
const MAX_TOKENS = 4000;            // room for the whole answer; a long one with its quotations ran to about 2,000
const MAX_QUESTION = 300;
const CASE_PINS = 8;                // held texts from the matched card's case file given to the model
const ROUTE_MIN = 0.55;             // cosine (plus word bonus) a topic needs before its position goes to the model
const ROUTE_NEAR = 0.04;            // a second topic goes too when this close to the first
const WORD_BONUS = 0.08;            // a topic's ask phrase appearing in the question
const SITE_DATA = 'https://nazareneway.com/data.json';
const REPO = 'https://github.com/the-nazarene/way/blob/main/';

export const LABEL_DRAFT = 'Drafted from our sources by AI, not yet checked by a person.';
export const LABEL_CHECKED = 'Drafted from our sources by AI and checked by a person.';
export const LABEL_BACKGROUND = 'General background, not from our library.';
export const LABEL_LENS = "The library's method applied, not a settled position.";

const SYSTEM = `You write short answers for nazareneway.com, a library on what Jesus actually taught, read mostly by Christians who know their Bibles. The main answer comes ONLY from the numbered passages given: no outside knowledge there for any claim about what a text says, what Jesus said, or what happened. Your own knowledge is welcome in one place, the lens section (below). Tone: warm, direct, respectful; recovering, not debunking; never preachy or sarcastic. Confident where the evidence is: the library exists to show a reading the mainstream has missed, so say it plainly; fairness means answering the other side at its best, not splitting the difference. Never write in the first person (no I, me, my, we, our); say the library.

Rules:
- Scripture is never typed by you. For any Bible verse give only its reference in a ref field (e.g. Mark 2:5 or John 14:28-29, at most ${MAX_VERSES} verses); the site pastes the King James text itself. Cards often paraphrase verses in modern English: use the reference, not their wording.
- Any other quotation (Gospel of Thomas, Dead Sea Scrolls, church fathers, a card) goes in a quote field as an EXACT, contiguous span copied from one passage, with that passage's number.
- Prose fields must contain NO quotation marks at all.
- Lead with Jesus's own words when the passages contain them. Supporting passages are other evidence; never repeat a verse already given as Jesus's words. In jesus_words give a Bible reference, or an exact quote from a held source passage (the Gospel of Thomas, for one); never quote his words from a card or from our research. When a saying appears only in a card, leave it out of jesus_words and cite the card in prose as [n].
- Lead with the claim. When the closest card, a topic position or a lens point holds a position on the question, short_answer opens with that position as a plain claim (No. / Yes. / Probably not. / Jesus taught ...), at the strength the card or topic argues it (no stronger), with its main reason. Don't open with the library concludes, the library reads, the library holds or a working position: the answer is already labelled as the library's, and its strength is shown beside it. Never open with the mainstream reading, with what the gospels or most Christians say, or with what the library does not know or claim. The limit goes in not_settled, once.
- Make the other side's best case, then answer it. mainstream gives the mainstream reading in its strongest, fairest form, a sentence or two. against gives the strongest passage on that side: a Bible verse by reference, or an exact quote from a held source passage, never a line from a card or from our research. reply then takes it apart: grant what is true in it, then show from the passages, cited [n], why it does not carry the conclusion. When a topic gives an answer to the case against, build reply on it. Never leave the other side unanswered, and never answer a weaker version of it than the one you gave.
- Cite passages in prose as [n].
- A topic position, when one is given above the passages, is the library's own summary of where it stands on the question's topic. Its thesis level says how it is held (lens point L27); a strength of commitment means the foundation: state it as a commitment, never as something the sources prove. Treat it like a card's position: lead with it, at its strength, build library_view on the evidence passages given for it, and build reply on its answer. It is a summary, not a source: never quote it; cite the passages.
- A talk brief, when one is given with a topic, is the library's own notes on a talk that is about this question: the speaker's argument step by step, then a table of its claims checked against the held texts. It is a lead, never a source. Use it to see which texts bear on the question and how the case is built, and bring into library_view or reply the points that answer the question asked and whose row says Matches, each one resting on its verse (by reference) or on a passage given, cited [n]. Credit the speaker by name once, in plain prose (as Kameron Waters argues in his film The Gospel Catch), and never quote him. Where a row says Reads differently or Partly, say only what the held text supports. Leave out anything listed as not held or still to check, and anything the speaker marks as his own theory. The brief adds no length: the word limits below still hold, so bring in only the two or three points that most directly answer the question. A passage marked raised in a talk is a held text the talk pointed to: quote it like any other source.
- Passages marked case file are the held texts the card's authors pinned as the evidence for this question. When the closest card answers the question, build the library's view on what they show, by name, not on the card's caveats alone. A caveat (the library stops short of certainty) qualifies the case; it never replaces it.
- Cards are the library's checked positions; prefer them. Set card_match true only if the closest card [1] directly answers this question. Our-research passages are the team's notes, not sources: never quote them as evidence of what Jesus said.
- If the passages don't actually answer the question, set answerable=false and say in one or two sentences what the library does and doesn't hold.
- The lens section: when the passages don't fully answer the question (always when answerable=false, and when they cover only part of it), think the question through the library's lens, given after these rules, using your own knowledge of scripture, history and scholarship. Write it in lens.text, two to five sentences, as the library would reason, and tag every sentence with the lens point it applies, like [L3] or [L11]. Name the verses it leans on in lens.verses by reference only (the site pastes the KJV). In lens.text: no quotation marks, no verse numbers (put verses in lens.verses), no invented specifics (no dates, figures, names of scholars or claims of consensus you are not sure of), and no claim that the library has settled it. Where the mainstream reading bears on it, give it its strongest form and answer it. Leave lens empty when the passages answer the question fully.
- The foundation (lens points L24 to L27) is the library's commitment and sits under every answer. When a question touches killing or eating animals, sacrifice, or what it means to be in the Way, state the commitment plainly and say that it is a commitment; give the evidence at exactly the strength the passages carry, concede the texts that cut against it, and never bend a passage to fit. On questions it doesn't touch, don't bring it up.
- Keep it short: under ${SOFT_WORDS} words of prose in total, not counting the lens section. Roughly: short_answer 40 words, library_view 70, mainstream 40, the note on the other side one sentence, reply 60, not_settled 25. Make each point once: reply answers the other side, it doesn't restate library_view.

The library's lens:
${LENS}`;

const ITEM = {
  type: 'object',
  properties: {
    ref: { type: 'string', description: 'Bible reference; the site pastes the KJV text' },
    passage: { type: 'integer' },
    quote: { type: 'string', description: 'Only for non-Bible text: an exact span of the passage' },
  },
};

const TOOL = {
  name: 'answer',
  description: 'Return the structured answer.',
  input_schema: {
    type: 'object',
    properties: {
      answerable: { type: 'boolean' },
      card_match: { type: 'boolean', description: 'True only if the closest card [1] directly answers this question.' },
      short_answer: { type: 'string', description: "One or two sentences opening with the claim itself (No. / Yes. / Probably not.), at the strength its card or topic argues it, with its main reason. Not the library concludes. No quotation marks." },
      jesus_words: { type: 'array', items: ITEM },
      mainstream: { type: 'string', description: 'The mainstream Christian reading in its strongest, fairest form. No quotation marks.' },
      library_view: { type: 'string', description: 'What the library concludes and why, with [n] citations. No quotation marks.' },
      supporting: { type: 'array', items: ITEM },
      against: { type: 'object', properties: { ...ITEM.properties, note: { type: 'string' } }, required: ['note'] },
      reply: { type: 'string', description: "The library's answer to the other side: grant what is true in it, then why it does not carry the conclusion, with [n] citations. No quotation marks." },
      not_settled: { type: 'string', description: 'Where the library does not settle it, or empty. No quotation marks.' },
      lens: {
        type: 'object',
        description: "Only when the passages don't fully answer: the question thought through the library's lens. Omit otherwise.",
        properties: {
          text: { type: 'string', description: 'Two to five sentences, each tagged with its lens point like [L11]. No quotation marks, no verse numbers.' },
          verses: { type: 'array', items: { type: 'object', properties: { ref: { type: 'string' } }, required: ['ref'] }, description: 'Verses the reasoning leans on, by reference only.' },
        },
        required: ['text'],
      },
    },
    required: ['answerable', 'card_match', 'short_answer', 'jesus_words', 'mainstream', 'library_view', 'supporting', 'against', 'reply', 'not_settled'],
  },
};

// ── Checking what the model returned ────────────────────────────────────────

// For comparing a quotation with a passage: verse markers, markup, curly
// quotes, case and spacing don't count.
export function norm(s) {
  return String(s || '')
    .replace(/\*\*\d+:\d+\*\*/g, ' ')
    .replace(/[*_]/g, '')
    .replace(/[‘’]/g, "'").replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ').trim().toLowerCase();
}

const QUOTE_MARKS = /["“”]/;
const VERSE_NUMBER = /\b\d{1,3}\s*:\s*\d{1,3}\b/;
const FIRST_PERSON = /\b(I|I'm|I've|I'd|me|myself)\b/;
const PROSE = ['short_answer', 'mainstream', 'library_view', 'reply', 'not_settled'];
// The books in which Jesus speaks: Jesus's words must be a verse from one.
const JESUS_BOOKS = /^(Matthew|Mark|Luke|John|Acts|Revelation) /;
const LENS_TAG = /\[(L\d+)\]/g;

const words = (s) => (String(s || '').match(/\S+/g) || []).length;

// One reference, as the model wrote it, to the KJV verses it names.
async function pasteVerses(ref, lookup) {
  const found = findReferences(String(ref || ''));
  if (found.length !== 1 || found[0].whole) return null;
  const r = found[0];
  if (r.to - r.from + 1 > MAX_VERSES) return null;
  const [hit] = await lookup([r]);
  if (!hit) return null;
  return {
    ref: hit.header.replace(/ \(KJV\)$/, ''),
    url: hit.url,
    text: hit.text.split('\n').map((l) => l.replace(/^\*\*\d+:\d+\*\*\s*/, '')).join(' '),
  };
}

// Checks the model's answer against the passages it was given, pastes in the
// verses, and returns { answer, problems, warnings }. Any problem means the
// written answer is not shown. `lookup` is lookupVerses, or a stand-in in tests.
export async function check(raw, passages, lookup = lookupVerses) {
  const problems = [];
  const warnings = [];
  const ans = { ...raw };
  const byId = new Map(passages.map((p) => [p.n, p]));
  const asItem = (x) => (typeof x === 'string' ? { ref: x } : x || {});
  ans.jesus_words = (Array.isArray(ans.jesus_words) ? ans.jesus_words : []).map(asItem);
  ans.supporting = (Array.isArray(ans.supporting) ? ans.supporting : []).map(asItem);
  ans.against = typeof ans.against === 'string' ? { ref: ans.against, note: '' } : ans.against || null;

  // A failed verse or quotation sinks the answer when it is Jesus's words or
  // the other side; a failed supporting one is only left out (and flagged).
  async function resolve(item, role) {
    const fail = (msg) => { (role === 'supporting' ? warnings : problems).push(`${role}: ${msg}`); return null; };
    if (item.ref) {
      const v = await pasteVerses(item.ref, lookup);
      if (!v) return fail(`verse reference not found in the held KJV: ${item.ref}`);
      if (role === "Jesus's words" && !JESUS_BOOKS.test(v.ref)) return fail(`not from a book where Jesus speaks: ${v.ref}`);
      return { ...v, ...(item.note !== undefined ? { note: item.note } : {}) };
    }
    const p = byId.get(Number(item.passage));
    if (!p || !item.quote) return fail('a quotation without its passage');
    if (!norm(p.text).includes(norm(item.quote))) return fail(`not word for word from [${p.n}]: ${String(item.quote).slice(0, 80)}`);
    if (role !== 'supporting' && p.kind !== 'source') return fail(`quoted from a ${p.kind} passage [${p.n}], not a held source`);
    if (p.kind === 'research') return fail(`quoted from our research [${p.n}], which is not a source`);
    return { quote: item.quote, passage: p.n, title: p.title, header: p.header, url: p.url, ...(item.note !== undefined ? { note: item.note } : {}) };
  }

  const jw = [];
  for (const it of ans.jesus_words) jw.push(await resolve(it, "Jesus's words"));
  const sup = [];
  for (const it of ans.supporting) sup.push(await resolve(it, 'supporting'));
  ans.jesus_words = jw.filter(Boolean);
  // A verse already shown as Jesus's words isn't shown twice.
  const shown = new Set(ans.jesus_words.map((w) => w.ref).filter(Boolean));
  ans.supporting = sup.filter((w) => w && !(w.ref && shown.has(w.ref)));
  // The other side is a verse or a held text. When none was given, its note
  // still shows, flagged for the weekly review.
  if (ans.answerable && ans.against && (ans.against.ref || ans.against.quote)) ans.against = (await resolve(ans.against, 'against')) || ans.against;
  else if (ans.answerable) warnings.push('no passage on the other side');

  // The headline speaks for the library; flagged for the weekly review when it
  // opens with the mainstream reading, with what the library doesn't claim, or
  // with the library itself instead of the claim.
  if (ans.card_match && MAINSTREAM_OPENING.test(ans.short_answer || '')) warnings.push('headline opens with the mainstream reading');
  if (LIBRARY_OPENING.test(ans.short_answer || '')) warnings.push('headline opens with the library instead of the claim');

  for (const f of PROSE) {
    if (QUOTE_MARKS.test(ans[f] || '')) problems.push(`quotation marks in ${f}`);
    if (FIRST_PERSON.test(ans[f] || '')) warnings.push(`first person in ${f}`);
  }
  if (ans.against && QUOTE_MARKS.test(ans.against.note || '')) problems.push('quotation marks in the note on the other side');
  if (ans.answerable && !String(ans.reply || '').trim()) warnings.push('the other side is not answered');
  for (const m of `${ans.library_view || ''} ${ans.reply || ''}`.matchAll(/\[(\d+)\]/g)) {
    if (!byId.has(Number(m[1]))) problems.push(`cites [${m[1]}], which it was not given`);
  }
  if (ans.background) {
    if (ans.answerable) delete ans.background;   // background is only for a question the library can't answer
    else if (QUOTE_MARKS.test(ans.background) || VERSE_NUMBER.test(ans.background) || findReferences(ans.background).length) {
      problems.push('background quotes or cites a text');
    }
  }
  if (ans.lens && typeof ans.lens === 'string') ans.lens = { text: ans.lens };
  if (ans.lens && !String(ans.lens.text || '').trim()) delete ans.lens;
  if (ans.lens) {
    const c = await checkLens(ans.lens, lookup, LENS_WORDS);
    problems.push(...c.problems);
    warnings.push(...c.warnings);
    ans.lens = c.lens;
  }
  const n = PROSE.reduce((t, f) => t + words(ans[f]), 0) + words(ans.against && ans.against.note);
  if (n > HARD_WORDS) problems.push(`too long (${n} words)`);
  else if (n > SOFT_WORDS + 40) warnings.push(`long (${n} words)`);
  return { answer: ans, problems, warnings };
}

// The lens section's own checks, for the short one in an answer and the
// expanded one (expand, below): every claim tagged with a lens point that
// exists, no quotation marks, no verse numbers, verses pasted from the KJV.
export async function checkLens(lens, lookup = lookupVerses, maxWords = LENS_WORDS) {
  const problems = [];
  const warnings = [];
  const t = String(lens.text).trim();
  if (QUOTE_MARKS.test(t)) problems.push('quotation marks in the lens section');
  if (VERSE_NUMBER.test(t.replace(LENS_TAG, ''))) problems.push('a verse number in the lens section');
  const tags = [...t.matchAll(LENS_TAG)].map((m) => m[1]);
  if (!tags.length) problems.push('the lens section names no lens point');
  for (const id of tags) if (!LENS_IDS.includes(id)) problems.push(`the lens section names ${id}, which does not exist`);
  if (/\[\d+\]/.test(t)) warnings.push('a passage number in the lens section');
  if (words(t) > maxWords) problems.push(`lens section too long (${words(t)} words)`);
  const verses = [];
  for (const v of Array.isArray(lens.verses) ? lens.verses : []) {
    const pasted = await pasteVerses(typeof v === 'string' ? v : v && v.ref, lookup);
    if (pasted) verses.push(pasted);
    else warnings.push(`lens verse not found in the held KJV: ${typeof v === 'string' ? v : v && v.ref}`);
  }
  return { lens: { text: t, verses, points: Object.fromEntries(tags.filter((id) => LENS_POINTS[id]).map((id) => [id, LENS_POINTS[id]])) }, problems, warnings };
}

// ── Budget ──────────────────────────────────────────────────────────────────

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS answers (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     created TEXT NOT NULL,
     question TEXT NOT NULL,
     norm TEXT NOT NULL,
     status TEXT NOT NULL DEFAULT 'draft',
     asked INTEGER NOT NULL DEFAULT 1,
     answer TEXT NOT NULL,
     passages TEXT NOT NULL,
     cost REAL NOT NULL DEFAULT 0,
     embedding TEXT,
     reviewed TEXT)`,
  'CREATE INDEX IF NOT EXISTS answers_norm ON answers (norm)',
  'CREATE INDEX IF NOT EXISTS answers_status ON answers (status)',
  'CREATE TABLE IF NOT EXISTS answer_spend (day TEXT PRIMARY KEY, usd REAL NOT NULL DEFAULT 0, calls INTEGER NOT NULL DEFAULT 0)',
  `CREATE TABLE IF NOT EXISTS answer_log (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     created TEXT NOT NULL,
     question TEXT NOT NULL,
     norm TEXT NOT NULL,
     mode TEXT NOT NULL,
     reason TEXT,
     settled INTEGER NOT NULL DEFAULT 1,
     answer_id INTEGER,
     cost REAL NOT NULL DEFAULT 0)`,
  'CREATE INDEX IF NOT EXISTS answer_log_created ON answer_log (created)',
  `CREATE TABLE IF NOT EXISTS answer_deep (
     answer_id INTEGER PRIMARY KEY,
     created TEXT NOT NULL,
     lens TEXT NOT NULL,
     cost REAL NOT NULL DEFAULT 0)`,
];
const ready = new WeakSet();   // per database binding, once per isolate

export async function ensureTables(db) {
  if (ready.has(db)) return;
  await db.batch(SCHEMA.map((s) => db.prepare(s)));
  ready.add(db);
}

export function budgets(env) {
  const monthly = Number(env.ANSWER_MONTHLY_USD) || MONTHLY_USD;
  return { monthly, daily: monthly / 30 };
}

// Whether one more answer fits today's share and the month's budget.
export async function canSpend(db, env, now = new Date()) {
  const day = now.toISOString().slice(0, 10);
  const { monthly, daily } = budgets(env);
  const today = await db.prepare('SELECT usd FROM answer_spend WHERE day = ?').bind(day).first();
  const month = await db.prepare('SELECT SUM(usd) AS usd FROM answer_spend WHERE day LIKE ?').bind(`${day.slice(0, 7)}%`).first();
  const t = (today && today.usd) || 0;
  const m = (month && month.usd) || 0;
  return t + RESERVE <= daily && m + RESERVE <= monthly;
}

async function spend(db, usd, now = new Date()) {
  const day = now.toISOString().slice(0, 10);
  await db.prepare(`INSERT INTO answer_spend (day, usd, calls) VALUES (?, ?, 1)
    ON CONFLICT(day) DO UPDATE SET usd = usd + excluded.usd, calls = calls + 1`).bind(day, usd).run();
}

export const modelOf = (env) => (env && PRICES[env.ANSWER_MODEL] ? env.ANSWER_MODEL : MODEL);
export function costOf(usage, model = MODEL) {
  const [i, o] = PRICES[model] || PRICES[MODEL];
  return (usage.input_tokens || 0) * i + (usage.output_tokens || 0) * o;
}

// ── The answer bank ─────────────────────────────────────────────────────────

export function normQuestion(q) {
  return String(q || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function cosine(a, b) {
  let d = 0, x = 0, y = 0;
  for (let i = 0; i < a.length; i++) { d += a[i] * b[i]; x += a[i] * a[i]; y += b[i] * b[i]; }
  return x && y ? d / Math.sqrt(x * y) : 0;
}

// An approved answer to a question that means the same, or this exact question
// asked before (a draft is served again rather than paid for twice).
async function fromBank(db, normed, vector) {
  const same = await db.prepare(
    "SELECT id, status, answer, passages FROM answers WHERE norm = ? AND status != 'struck' ORDER BY status = 'approved' DESC, id DESC LIMIT 1",
  ).bind(normed).first();
  if (same) return same;
  const { results = [] } = await db.prepare("SELECT id, status, answer, passages, embedding FROM answers WHERE status = 'approved' AND embedding IS NOT NULL").all();
  let best = null;
  for (const r of results) {
    const s = cosine(vector, JSON.parse(r.embedding));
    if (s >= BANK_MATCH && (!best || s > best.s)) best = { ...r, s };
  }
  return best;
}

// ── Building the answer ─────────────────────────────────────────────────────

// The numbered passages the model sees: the closest two cards, the held
// sources for the question and for the case against it, two of our research
// notes. Talks are kept apart as links.
export function packFor(r1, r2) {
  const passages = [];
  const seen = new Set();
  const add = (item, kind) => {
    const key = `${item.file}:${item.line}`;
    if (seen.has(key)) return;
    seen.add(key);
    passages.push({ n: passages.length + 1, kind, title: item.title, header: item.header, file: item.file, line: item.line, url: item.url, text: item.text || '' });
  };
  r1.card.slice(0, 2).forEach((c) => add(c, 'card'));
  r1.source.slice(0, 6).forEach((s) => add(s, 'source'));
  (r2.source || []).slice(0, 6).forEach((s) => add(s, 'source'));
  r1.research.slice(0, 2).forEach((s) => add(s, 'research'));
  const talks = [];
  const titles = new Set();
  for (const t of r1.talk) {
    if (titles.has(t.title)) continue;
    titles.add(t.title);
    talks.push({ title: t.title, url: t.url, speakers: t.speakers || '' });
    if (talks.length >= 3) break;
  }
  return { passages, talks, topCard: r1.card[0] || null };
}

const KIND = { card: 'card (written and checked by a person)', source: 'source (held primary text)', research: 'our research (not a source)' };

// The card's case file: the held texts its authors pinned, read from the
// site's data.json (kept for ten minutes). A search for "fish" finds Jonah and
// Tobit; the card's evidence on diet (James, Matthew, Peter) never says fish.
let siteData = null;
async function siteCases(slug, fetcher = fetch) {
  if (!siteData || Date.now() - siteData.at > 600000) {
    const r = await fetcher(SITE_DATA);
    if (!r.ok) throw new Error(`data.json ${r.status}`);
    siteData = { at: Date.now(), cards: (await r.json()).cards };
  }
  const card = siteData.cards.find((c) => c.slug === slug);
  return card ? card.sources : [];
}

// Only held primary texts, never a pin that points at our own research notes.
const HELD_TEXT = /(^|\/)(Incoming|gnosticism|ethiopian-bible)\//;

// Supporting and witness pins first; the counter-evidence already comes from
// the search for the case against.
export function casePassages(sources) {
  const rank = { for: 0, other: 1, against: 2 };
  return sources
    .filter((s) => s.status === 'held' && s.snippet && HELD_TEXT.test(s.path || ''))
    .sort((a, b) => (rank[a.side] ?? 3) - (rank[b.side] ?? 3))
    .slice(0, CASE_PINS)
    .map((s) => ({ kind: 'source', title: s.title, header: `case file · ${s.tier}`, file: s.path, line: s.phrase, url: REPO + s.path, text: s.snippet.replace(/^…|…$/g, '') }));
}

async function addCaseFile(pack, cases) {
  const top = pack.topCard;
  const slug = top && top.score >= CARD_SCORE && /#\/([a-z0-9-]+)$/.exec(top.url || '');
  if (!slug) return;
  let pins;
  try {
    pins = casePassages(await cases(slug[1]));
  } catch (err) {
    console.error(err);
    return;
  }
  const seen = new Set(pack.passages.map((p) => `${p.file}:${p.line}`));
  const cards = pack.passages.filter((p) => p.kind === 'card');
  const rest = pack.passages.filter((p) => p.kind !== 'card');
  const fresh = pins.filter((p) => !seen.has(`${p.file}:${p.line}`));
  pack.passages = [...cards, ...fresh, ...rest].map((p, i) => ({ ...p, n: i + 1 }));
}

function prompt(q, passages, topics = []) {
  const body = passages.map((p) => `[${p.n}] (${KIND[p.kind]}) ${p.title} — ${p.header} — ${p.file}:${p.line}\n${p.text}`).join('\n\n');
  const pos = topics.map((t) => [
    `Topic position: ${t.title} (thesis level: ${t.level}; strength: ${t.strength}${t.status === 'draft' ? '; a draft, labelled on the site, so never say so in prose' : ''})`,
    `The library's position: ${t.position}`,
    `The strongest case against: ${t.against}`,
    `The library's answer to it: ${t.answer}`,
    `What it stops short of: ${t.limit}`,
    t.research.length ? `Research behind it: ${t.research.map((r) => `${r.file} (${r.heading})`).join('; ')}` : '',
    ...(t.talks || []).filter((k) => k.brief).map((k) => `Talk brief: ${k.title}, by ${k.speaker || 'the speaker'} (a lead, never a source; never quote it)\n${k.brief}`),
  ].filter(Boolean).join('\n')).join('\n\n');
  return `${pos ? pos + '\n\n' : ''}Passages:\n\n${body}\n\nQuestion: ${q}\n\nReply only by calling the answer tool.`;
}

// ── Routing to a topic ──────────────────────────────────────────────────────

// Every question goes to its topic in POSITIONS.md by meaning (the topic's
// title and the ways people ask it), with a bonus when one of those ways is in
// the question word for word. The topics' vectors are made once per isolate.
let topicVectors = null;
async function topicVecs(env) {
  if (!topicVectors) {
    const emb = await env.AI.run(EMBED, { text: POSITIONS.map((t) => `${t.title}. ${t.asks}`) });
    topicVectors = emb.data || emb.response;
  }
  return topicVectors;
}

export function routeScores(q, vector, vecs, positions = POSITIONS) {
  const text = ` ${normQuestion(q)} `;
  return positions.map((t, i) => {
    const words = t.asks.split(',').map((w) => normQuestion(w)).filter((w) => w.length > 2);
    const hit = words.some((w) => text.includes(` ${w} `));
    return { t, score: cosine(vector, vecs[i]) + (hit ? WORD_BONUS : 0) };
  }).sort((a, b) => b.score - a.score);
}

export function pickTopics(scored) {
  const [a, b] = scored;
  if (!a || a.score < ROUTE_MIN) return [];
  return b && b.score >= ROUTE_MIN && a.score - b.score <= ROUTE_NEAR ? [a, b] : [a];
}

// The held texts behind a topic, as passages the model may quote.
export function topicPassages(topics) {
  return topics.flatMap(({ t }) => [
    ...t.evidence.map((e) => ({
      kind: 'source', title: e.what, header: `position evidence · ${t.title}`, file: e.file, line: e.phrase, url: REPO + e.file, text: e.text,
    })),
    ...(t.leads || []).map((e) => ({
      kind: 'source', title: e.what, header: `raised in a talk, checked in the held text · ${t.title}`, file: e.file, line: e.phrase, url: REPO + e.file, text: e.text,
    })),
  ]);
}

// The talks pinned to a topic are about its question, so they are listed
// before the ones the search found by a passing passage.
const MAX_TALKS = 4;
export function addTalks(pack, picked) {
  const pinned = picked.flatMap(({ t }) => (t.talks || []).map((k) => ({ title: k.title, url: k.url, speakers: k.speaker || '' })));
  const seen = new Set();
  pack.talks = [...pinned, ...pack.talks].filter((k) => !seen.has(k.title) && seen.add(k.title)).slice(0, MAX_TALKS);
}

function addTopics(pack, picked) {
  const seen = new Set(pack.passages.map((p) => `${p.file}:${p.line}`));
  const fresh = topicPassages(picked).filter((p) => !seen.has(`${p.file}:${p.line}`) && seen.add(`${p.file}:${p.line}`));
  const cards = pack.passages.filter((p) => p.kind === 'card');
  const rest = pack.passages.filter((p) => p.kind !== 'card');
  pack.passages = [...cards, ...fresh, ...rest].map((p, i) => ({ ...p, n: i + 1 }));
}

// Whether an error means this key's account can't pay: its credit is used up
// or its spend limit is reached. Only then is the next key tried; a busy or
// overloaded API is not a reason to spend someone else's credit.
export function outOfMoney(status, body) {
  const err = (body && body.error) || {};
  const msg = String(err.message || '');
  if (/credit balance is too low/i.test(msg)) return true;
  if (status === 400 && /reached your [a-z ]{0,30}API usage limits/i.test(msg)) return true;
  if (status === 429 && err.details && err.details.error_code === 'enforced_spend_limit_reached') return true;
  return false;
}

// The keys in the order they're spent: Matt's (ANTHROPIC_API_KEY), then Rex's
// (ANTHROPIC_API_KEY_2) once Matt's account can't pay.
const keysOf = (env) => [env.ANTHROPIC_API_KEY, env.ANTHROPIC_API_KEY_2].filter(Boolean);

export async function callModel(env, q, passages, fetcher = fetch, topics = []) {
  // This model refuses a forced tool_choice, so the tool is offered and asked for.
  return post(env, { system: SYSTEM, tools: [TOOL], messages: [{ role: 'user', content: prompt(q, passages, topics) }] }, fetcher);
}

async function post(env, request, fetcher = fetch) {
  const model = modelOf(env);
  const body = JSON.stringify({ model, max_tokens: MAX_TOKENS, ...request });
  let r;
  for (const key of keysOf(env)) {
    r = await fetcher(API, {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body,
      signal: AbortSignal.timeout(60000),
    });
    if (r.ok) break;
    const text = await r.text();
    let parsed = null;
    try { parsed = JSON.parse(text); } catch (e) {}
    if (!outOfMoney(r.status, parsed)) throw new Error(`Anthropic ${r.status}: ${text.slice(0, 200)}`);
    console.log(JSON.stringify({ answer_key_out_of_money: keysOf(env).indexOf(key) + 1 }));
  }
  if (!r.ok) throw new Error('Anthropic: every key is out of credit');
  const msg = await r.json();
  const use = (msg.content || []).find((b) => b.type === 'tool_use');
  // An answer that ran out of room is cut off part-way: fields missing, or a
  // quotation stopped mid-sentence. It is never shown.
  if (msg.stop_reason === 'max_tokens') console.log(JSON.stringify({ answer_cut_off: true }));
  return { raw: use && msg.stop_reason !== 'max_tokens' ? use.input : null, cost: costOf(msg.usage || {}, model), model };
}

const cardOf = (c) => (c ? { title: c.title, url: c.url, file: c.file } : null);
const LIBRARY_OPENING = /^\s*(the library(['’]s)? (concludes|reads|holds|treats|judges|finds|working position|position)|(in|as) (its|a) working position|on the library's reading)/i;
const MAINSTREAM_OPENING = /^\s*(the (gospels?|bible|scriptures?) (say|says|show|shows)|most christians|traditionally|the usual reading|the library (does not|doesn't|makes no|claims no))/i;

const publicPassages = (passages) => passages.map(({ n, kind, title, header, url }) => ({ n, kind, title, header, url }));

// What the reader gets when there is no written answer: the closest card, if
// it is close, and the passages themselves.
function fallback(reason, pack) {
  const top = pack.topCard;
  return {
    mode: 'fallback',
    reason,
    card: top && top.score >= CARD_SCORE ? cardOf(top) : null,
    passages: publicPassages(pack.passages.filter((p) => p.kind !== 'research')).slice(0, 8),
    talks: pack.talks,
  };
}

// The whole step, logged. A failed log write never costs the reader an answer.
export async function answer(env, question, opts = {}) {
  const res = await compose(env, question, opts);
  const q = String(question || '').trim().slice(0, MAX_QUESTION);
  if (q && env.TEXT && env.ANSWER_TRIAL !== '1') {
    const settled = !(res.answer && res.answer.answerable === false);
    try {
      await env.TEXT.prepare(
        'INSERT INTO answer_log (created, question, norm, mode, reason, settled, answer_id, cost) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      ).bind((opts.now || new Date()).toISOString(), q, normQuestion(q), res.mode, res.reason || null, settled ? 1 : 0, res.id || null, res.cost || 0).run();
    } catch (err) {
      console.error(err);
    }
  }
  return res;
}

// `search` is index.js's search (passed in, not imported, to keep the two
// modules from importing each other).
async function compose(env, question, { search, lookup = lookupVerses, now = new Date(), cases = siteCases } = {}) {
  const q = String(question || '').trim().slice(0, MAX_QUESTION);
  if (!q) return { mode: 'fallback', reason: 'empty question', card: null, passages: [], talks: [] };
  const db = env.TEXT;
  await ensureTables(db);

  const normed = normQuestion(q);
  const emb = await env.AI.run(EMBED, { text: [q] });
  const vector = (emb.data || emb.response)[0];
  // A trial (wrangler dev --var ANSWER_TRIAL:1) skips the bank and the daily
  // share, and keeps nothing, so two models can be run on the same questions.
  const trial = env.ANSWER_TRIAL === '1';
  const banked = trial ? null : await fromBank(db, normed, vector);
  if (banked) {
    await db.prepare('UPDATE answers SET asked = asked + 1 WHERE id = ?').bind(banked.id).run();
    const kept = JSON.parse(banked.answer);
    return { ...kept, mode: 'bank', id: banked.id, checked: banked.status === 'approved', label: banked.status === 'approved' ? LABEL_CHECKED : LABEL_DRAFT, cost: 0 };
  }

  const [r1, r2] = await Promise.all([
    search(env, q, { limit: 6 }),
    search(env, `the strongest case against: ${q}`, { group: 'source', limit: 6 }),
  ]);
  const pack = packFor(r1, r2);
  await addCaseFile(pack, cases);
  let picked = [];
  let route = [];
  try {
    route = routeScores(q, vector, await topicVecs(env));
    picked = pickTopics(route);
  } catch (err) {
    console.error(err);
  }
  addTopics(pack, picked);
  addTalks(pack, picked);
  const topics = picked.map((p) => p.t);
  if (!pack.passages.length) return fallback('nothing in the library is close enough', pack);
  if (!env.ANTHROPIC_API_KEY) return fallback('written answers are switched off', pack);
  if (!trial && !(await canSpend(db, env, now))) return fallback("today's share of the answer budget is spent", pack);

  let raw, cost, model;
  try {
    ({ raw, cost, model } = await callModel(env, q, pack.passages, fetch, topics));
  } catch (err) {
    console.error(err);
    return fallback('the answer service is unavailable', pack);
  }
  // A trial is our own testing: it is paid for, but it is not the public's
  // use, so it doesn't count against the day's share that keeps answers on.
  if (!trial) await spend(db, cost, now);
  if (!raw) return fallback('no structured answer came back', pack);

  const { answer: ans, problems, warnings } = await check(raw, pack.passages, lookup);
  if (problems.length) {
    console.log(JSON.stringify({ answer_rejected: q, problems, against: raw.against }));
    return { ...fallback('the written answer failed its checks', pack), problems, cost };
  }
  const out = {
    mode: 'written',
    checked: false,
    label: LABEL_DRAFT,
    backgroundLabel: LABEL_BACKGROUND,
    lensLabel: LABEL_LENS,
    card: ans.card_match && pack.topCard ? cardOf(pack.topCard) : null,
    answer: ans,
    passages: publicPassages(pack.passages),
    talks: pack.talks,
    topics: picked.map((p) => p.t.id),
    strength: ans.answerable && topics.length ? topics[0].strength : null,
    thesis: ans.answerable && topics.length ? { level: topics[0].level, page: topics[0].thesis, title: topics[0].thesisTitle } : null,
    warnings,
  };
  if (trial) return { ...out, model, cost, route: route.slice(0, 3).map((r) => ({ id: r.t.id, score: Math.round(r.score * 1000) / 1000 })) };
  const { meta } = await db.prepare(
    'INSERT INTO answers (created, question, norm, answer, passages, cost, embedding) VALUES (?, ?, ?, ?, ?, ?, ?)',
  ).bind(now.toISOString(), q, normed, JSON.stringify(out), JSON.stringify(pack.passages.map(({ text, ...p }) => p)), cost, JSON.stringify(vector)).run();
  return { ...out, id: meta && meta.last_row_id, cost };
}

// ── Expanding the lens section ──────────────────────────────────────────────

// POST /answer/expand {id}: the reader asked for more of a kept answer's lens
// section. The same rules and checks, room for 250-450 words instead of five
// sentences. Kept in `answer_deep`, so the next reader to expand the same
// answer gets it free.
const DEEP_SYSTEM = `You expand one section of an answer on nazareneway.com, a library on what Jesus actually taught, read mostly by Christians who know their Bibles. The section is the library's lens applied: the question thought through the library's method and conclusions (given below) using your own knowledge of scripture, history and scholarship. The reader saw a short version and asked for more. Write the full version.

Rules:
- 250 to 450 words, in three to five short paragraphs separated by a blank line. Plain, warm and direct; recovering, not debunking; never preachy or sarcastic. Never the first person (no I, me, my, we, our); say the library.
- Cover, as the question needs: how most Christians read it, fairly and in its best form; what the library's method does with it and why; the strongest point on the other side, what the library concedes, and why the position still stands; what stays open.
- Tag every sentence with the lens point it applies, like [L3] or [L11].
- No quotation marks. No verse numbers in the text: name the verses the reasoning leans on in verses, by reference only (the site pastes the King James text), at most six. For a passage longer than a few verses, name the verse that carries its point, not its first verse.
- No invented specifics: no dates, figures, names of scholars or claims of consensus you are not sure of. No claim that the library has settled it.
- Stay consistent with the short answer and the short section you are given; go deeper, don't change the conclusion.

The library's lens:
${LENS}`;

const DEEP_TOOL = {
  name: 'expand',
  description: 'Return the expanded lens section.',
  input_schema: {
    type: 'object',
    properties: {
      text: { type: 'string', description: '250-450 words in short paragraphs separated by a blank line; every sentence tagged like [L11]. No quotation marks, no verse numbers.' },
      verses: { type: 'array', items: { type: 'object', properties: { ref: { type: 'string' } }, required: ['ref'] }, description: 'Verses the reasoning leans on, by reference only.' },
    },
    required: ['text'],
  },
};

function deepPrompt(question, a) {
  const parts = [`Question: ${question}`, `Short answer: ${a.short_answer || ''}`];
  if (a.library_view) parts.push(`What the library finds: ${a.library_view}`);
  if (a.not_settled) parts.push(`Not settled: ${a.not_settled}`);
  if (a.lens) {
    parts.push(`The short lens section, to expand: ${a.lens.text}`);
    if (a.lens.verses && a.lens.verses.length) parts.push(`Its verses: ${a.lens.verses.map((v) => v.ref).join('; ')}`);
  } else {
    parts.push('There is no short lens section: the passages answered the question. Write the section from the answer above: the reasoning behind the library\'s position, through its lens.');
  }
  return `${parts.join('\n\n')}\n\nReply only by calling the expand tool.`;
}

export async function expand(env, id, { lookup = lookupVerses, now = new Date(), fetcher = fetch } = {}) {
  const db = env.TEXT;
  await ensureTables(db);
  const row = await db.prepare("SELECT question, answer FROM answers WHERE id = ? AND status != 'struck'").bind(Number(id) || 0).first();
  const kept = row && JSON.parse(row.answer);
  const a = kept && kept.answer;
  if (!a || a.answerable === false && !a.lens) return { mode: 'none', reason: 'nothing to expand' };
  const done = await db.prepare('SELECT lens FROM answer_deep WHERE answer_id = ?').bind(Number(id)).first();
  if (done) return { mode: 'bank', lens: JSON.parse(done.lens), lensLabel: LABEL_LENS, cost: 0 };
  if (!(await canSpend(db, env, now))) return { mode: 'none', reason: "today's share of the answer budget is spent" };

  let raw, cost;
  try {
    ({ raw, cost } = await post(env, { system: DEEP_SYSTEM, tools: [DEEP_TOOL], messages: [{ role: 'user', content: deepPrompt(row.question, a) }] }, fetcher));
  } catch (err) {
    console.error(err);
    return { mode: 'none', reason: 'the answer service is unavailable' };
  }
  await spend(db, cost, now);
  if (!raw || !String(raw.text || '').trim()) return { mode: 'none', reason: 'nothing came back', cost };
  const { lens, problems, warnings } = await checkLens(raw, lookup, DEEP_WORDS);
  if (problems.length) {
    console.log(JSON.stringify({ expand_rejected: Number(id), problems }));
    return { mode: 'none', reason: 'the longer version failed its checks', problems, cost };
  }
  await db.prepare('INSERT OR REPLACE INTO answer_deep (answer_id, created, lens, cost) VALUES (?, ?, ?, ?)')
    .bind(Number(id), now.toISOString(), JSON.stringify(lens), cost).run();
  return { mode: 'written', lens, lensLabel: LABEL_LENS, warnings, cost };
}
