// Run: node --test site/search/test/*.test.mjs
// The answer step's checks, budget and bank, against stand-ins: no Anthropic
// call, no Cloudflare account. The KJV is read from the repo's own files.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, norm, canSpend, costOf, normQuestion, cosine, packFor, casePassages, routeScores, pickTopics, topicPassages, addTalks, answer, outOfMoney, callModel, expand } from '../src/answer.js';
import worker from '../src/index.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

// lookupVerses, reading the held KJV from disk instead of GitHub.
async function lookup(refs) {
  return refs.map((r) => {
    const lines = readFileSync(join(root, r.file), 'utf8').split('\n');
    const got = [];
    for (let v = r.from; v <= r.to; v++) {
      const i = lines.findIndex((l) => l.startsWith(`**${r.chapter}:${v}**`));
      if (i < 0) break;
      got.push({ line: i + 1, text: lines[i] });
    }
    if (!got.length) return null;
    const span = got.length > 1 ? `${r.chapter}:${r.from}-${r.from + got.length - 1}` : `${r.chapter}:${r.from}`;
    return { header: `${r.book} ${span} (KJV)`, url: `https://x/${r.file}#L${got[0].line}`, text: got.map((g) => g.text).join('\n') };
  }).filter(Boolean);
}

const passages = [
  { n: 1, kind: 'card', title: 'Card', header: 'H', url: 'u1', text: 'The cross did not open a door that Mark 2 shows already open.' },
  { n: 2, kind: 'source', title: 'Thomas', header: 'Saying 14', url: 'u2', text: '**14** Jesus said to them, If you fast, you will give rise to sin for yourselves.' },
  { n: 3, kind: 'research', title: 'Notes', header: 'H', url: 'u3', text: 'Our own notes say something.' },
];

const good = () => ({
  answerable: true,
  card_match: true,
  short_answer: 'No. Jesus forgives directly.',
  jesus_words: [{ ref: 'Mark 2:5' }, 'Matthew 6:14-15'],
  mainstream: 'Most Christians read the cross as the price of forgiveness.',
  library_view: 'The card holds that Jesus forgave before the cross [1].',
  supporting: [{ passage: 1, quote: 'the cross did not open a door' }],
  against: { ref: 'Hebrews 9:22', note: 'The strongest text on the other side.' },
  reply: 'Hebrews is a sermon on the Levitical system; asked directly, Jesus forgave [1].',
  not_settled: '',
});

test('verses are pasted from the KJV, not typed by the model', async () => {
  const { answer: a, problems } = await check(good(), passages, lookup);
  assert.deepEqual(problems, []);
  assert.equal(a.jesus_words[0].ref, 'Mark 2:5');
  assert.match(a.jesus_words[0].text, /^When Jesus saw their faith, he said unto the sick of the palsy, Son, thy sins be forgiven thee\.$/);
  assert.equal(a.jesus_words[1].ref, 'Matthew 6:14-15');           // a bare string is a reference
  assert.match(a.against.text, /without shedding of blood is no remission/);
  assert.equal(a.against.note, 'The strongest text on the other side.');
});

test('a reference the KJV does not have, or a whole chapter, fails', async () => {
  for (const ref of ['Mark 99:1', 'Psalm 23', 'John 3:1-20']) {
    const raw = { ...good(), jesus_words: [{ ref }] };
    const { problems } = await check(raw, passages, lookup);
    assert.ok(problems.some((p) => /verse reference not found/.test(p)), ref);
  }
});

test('a quotation must be word for word from its passage', async () => {
  let raw = { ...good(), against: { passage: 2, quote: 'if you fast you will sin', note: 'x' } };
  const { problems } = await check(raw, passages, lookup);
  assert.ok(problems.some((p) => /not word for word/.test(p)));
  // a supporting one that fails is left out and flagged, not fatal
  raw = { ...good(), supporting: [{ passage: 1, quote: 'the cross opened no door' }, 'Matthew 5:43-48'] };
  const res = await check(raw, passages, lookup);
  assert.deepEqual(res.problems, []);
  assert.ok(res.warnings.some((w) => /not word for word/.test(w)));
  assert.deepEqual(res.answer.supporting.map((w) => w.ref), ['Matthew 5:43-48']);
  assert.ok(norm('“If you fast,”  you **14:2** WILL').includes('"if you fast," you will'));
});

test("Jesus's words and the other side come from held sources, not cards or notes", async () => {
  let { problems } = await check({ ...good(), jesus_words: [{ passage: 1, quote: 'the cross did not open a door' }] }, passages, lookup);
  assert.ok(problems.some((p) => /card passage/.test(p)));
  ({ problems } = await check({ ...good(), against: { passage: 3, quote: 'Our own notes say something', note: 'x' } }, passages, lookup));
  assert.ok(problems.some((p) => /research passage/.test(p)));
  const noOther = await check({ ...good(), against: { note: 'The library holds no text against this.' } }, passages, lookup);
  assert.deepEqual(noOther.problems, []);
  assert.ok(noOther.warnings.includes('no passage on the other side'));
  ({ problems } = await check({ ...good(), jesus_words: [{ passage: 2, quote: 'If you fast, you will give rise to sin' }] }, passages, lookup));
  assert.deepEqual(problems, []);                                    // Thomas is a held source
});

test('prose carries no quotation marks; background carries no texts', async () => {
  let { problems } = await check({ ...good(), library_view: 'He said "go and learn" [1].' }, passages, lookup);
  assert.ok(problems.some((p) => /quotation marks/.test(p)));
  const thin = { ...good(), answerable: false, against: { note: '' }, background: 'Christians speak of the Spirit as present at Pentecost.' };
  ({ problems } = await check(thin, passages, lookup));
  assert.deepEqual(problems, []);
  ({ problems } = await check({ ...thin, background: 'Acts 2:4 says they were filled.' }, passages, lookup));
  assert.ok(problems.some((p) => /background/.test(p)));
  ({ problems } = await check({ ...thin, background: 'Christians call it the "Comforter".' }, passages, lookup));
  assert.ok(problems.some((p) => /background/.test(p)));
});

test("Jesus's words are from a book where he speaks; supporting quotes are never our research", async () => {
  let { problems } = await check({ ...good(), jesus_words: [{ ref: 'Romans 3:23' }] }, passages, lookup);
  assert.ok(problems.some((p) => /where Jesus speaks/.test(p)));
  ({ problems } = await check({ ...good(), jesus_words: [{ ref: '1 John 4:8' }] }, passages, lookup));
  assert.ok(problems.some((p) => /where Jesus speaks/.test(p)));
  const { answer: a, warnings } = await check({ ...good(), supporting: [{ passage: 3, quote: 'Our own notes say something' }] }, passages, lookup);
  assert.deepEqual(a.supporting, []);
  assert.ok(warnings.some((w) => /our research/.test(w)));
});

test('the lens section: tagged, unquoted, verses pasted', async () => {
  const thin = { ...good(), answerable: false, against: { note: '' } };
  const lens = { text: 'Jesus ranked the Law by its weightier matters [L15], so a tithe is kept without neglecting mercy [L1].', verses: [{ ref: 'Matthew 23:23' }, { ref: 'Nowhere 9:9' }] };
  let { answer: a, problems, warnings } = await check({ ...thin, lens }, passages, lookup);
  assert.deepEqual(problems, []);
  assert.equal(a.lens.verses.length, 1);
  assert.match(a.lens.verses[0].text, /tithe of mint/);
  assert.ok(warnings.some((w) => /Nowhere/.test(w)));
  ({ problems } = await check({ ...thin, lens: { text: 'He said "pay tithes" [L15].' } }, passages, lookup));
  assert.ok(problems.some((p) => /quotation marks in the lens/.test(p)));
  ({ problems } = await check({ ...thin, lens: { text: 'Matthew 23:23 settles it [L15].' } }, passages, lookup));
  assert.ok(problems.some((p) => /verse number in the lens/.test(p)));
  ({ problems } = await check({ ...thin, lens: { text: 'Mercy outranks ritual.' } }, passages, lookup));
  assert.ok(problems.some((p) => /names no lens point/.test(p)));
  ({ problems } = await check({ ...thin, lens: { text: 'Mercy outranks ritual [L99].' } }, passages, lookup));
  assert.ok(problems.some((p) => /L99/.test(p)));
  ({ answer: a, problems } = await check({ ...good(), lens: { text: '  ' } }, passages, lookup));
  assert.deepEqual(problems, []);
  assert.equal(a.lens, undefined);
});

test('citations, length and first person', async () => {
  let { problems, warnings } = await check({ ...good(), library_view: 'See [9].' }, passages, lookup);
  assert.ok(problems.some((p) => /\[9\]/.test(p)));
  ({ problems } = await check({ ...good(), library_view: 'word '.repeat(480) }, passages, lookup));
  assert.ok(problems.some((p) => /too long/.test(p)));
  ({ problems, warnings } = await check({ ...good(), short_answer: 'I think not.' }, passages, lookup));
  assert.deepEqual(problems, []);
  assert.ok(warnings.some((w) => /first person/.test(w)));
});

test('the headline leads with the claim, and the other side gets an answer', async () => {
  let { warnings } = await check(good(), passages, lookup);
  assert.deepEqual(warnings, []);
  ({ warnings } = await check({ ...good(), short_answer: 'The library reads the evidence as pointing to no.' }, passages, lookup));
  assert.ok(warnings.some((w) => /instead of the claim/.test(w)));
  ({ warnings } = await check({ ...good(), short_answer: 'In its working position, the library says no.' }, passages, lookup));
  assert.ok(warnings.some((w) => /instead of the claim/.test(w)));
  ({ warnings } = await check({ ...good(), reply: '' }, passages, lookup));
  assert.ok(warnings.some((w) => /not answered/.test(w)));
  const { problems } = await check({ ...good(), reply: 'See [9].' }, passages, lookup);
  assert.ok(problems.some((p) => /\[9\]/.test(p)));
});

// A D1 stand-in that knows only the statements the budget runs.
function spendDb(today, month) {
  return {
    prepare: (sql) => ({
      bind: () => ({
        first: async () => (/WHERE day = \?/.test(sql) ? (today == null ? null : { usd: today }) : { usd: month }),
      }),
    }),
  };
}

test('the budget: a day share of the month, and the month itself', async () => {
  const env = { ANSWER_MONTHLY_USD: '10' };
  assert.equal(await canSpend(spendDb(null, 0), env), true);
  assert.equal(await canSpend(spendDb(0.2, 3), env), true);           // 0.2 + 0.12 <= 0.333
  assert.equal(await canSpend(spendDb(0.3, 3), env), false);          // today's share is spent
  assert.equal(await canSpend(spendDb(0, 9.97), env), false);         // the month is spent
  assert.equal(Math.round(costOf({ input_tokens: 10000, output_tokens: 1000 }, 'claude-sonnet-5-5') * 1000) / 1000, 0.03);
  assert.equal(Math.round(costOf({ input_tokens: 10000, output_tokens: 1000 }) * 1000) / 1000, 0.06);   // Opus, the default
});

test("the second key is used only when the first account can't pay", async () => {
  assert.equal(outOfMoney(400, { error: { type: 'invalid_request_error', message: 'Your credit balance is too low to access the Anthropic API.' } }), true);
  assert.equal(outOfMoney(400, { error: { message: 'You have reached your specified workspace API usage limits.' } }), true);
  assert.equal(outOfMoney(429, { error: { type: 'rate_limit_error', details: { error_code: 'enforced_spend_limit_reached' } } }), true);
  assert.equal(outOfMoney(429, { error: { type: 'rate_limit_error', message: 'Rate limited' } }), false);
  assert.equal(outOfMoney(529, { error: { type: 'overloaded_error' } }), false);

  const ok = { content: [{ type: 'tool_use', input: { answerable: true } }], usage: { input_tokens: 1000, output_tokens: 100 } };
  const reply = (status, body) => ({ ok: status === 200, status, text: async () => JSON.stringify(body), json: async () => body });
  const used = [];
  const broke = { error: { message: 'Your credit balance is too low to access the Anthropic API.' } };
  let fetcher = async (url, init) => { used.push(init.headers['x-api-key']); return init.headers['x-api-key'] === 'matt' ? reply(400, broke) : reply(200, ok); };
  const res = await callModel({ ANTHROPIC_API_KEY: 'matt', ANTHROPIC_API_KEY_2: 'rex' }, 'q', [], fetcher);
  assert.deepEqual(used, ['matt', 'rex']);
  assert.deepEqual(res.raw, { answerable: true });

  used.length = 0;
  fetcher = async (url, init) => { used.push(init.headers['x-api-key']); return reply(529, { error: { type: 'overloaded_error', message: 'Overloaded' } }); };
  await assert.rejects(callModel({ ANTHROPIC_API_KEY: 'matt', ANTHROPIC_API_KEY_2: 'rex' }, 'q', [], fetcher), /529/);
  assert.deepEqual(used, ['matt']);                                  // busy is not broke: Rex's key untouched
  await assert.rejects(callModel({ ANTHROPIC_API_KEY: 'matt' }, 'q', [], async () => reply(400, broke)), /out of credit/);
});

test('expand: the longer lens section is checked, kept, and served free the second time', async () => {
  const kept = { answer: { short_answer: 'Yes.', lens: { text: 'Mercy outranks ritual [L15].', verses: [{ ref: 'Matthew 23:23' }] } } };
  const deep = new Map();
  const db = {
    batch: async () => [],
    prepare: (sql) => ({
      bind: (...args) => ({
        first: async () => {
          if (/FROM answers/.test(sql)) return args[0] === 7 ? { question: 'Do I have to tithe?', answer: JSON.stringify(kept) } : null;
          if (/FROM answer_deep/.test(sql)) return deep.get(args[0]) || null;
          return { usd: 0 };
        },
        run: async () => { if (/answer_deep/.test(sql)) deep.set(args[0], { lens: args[2] }); return {}; },
      }),
    }),
  };
  const long = 'Most Christians read the tithe as a standing duty [L9]. Jesus ranked the Law by its weightier matters [L15].\n\nSo the library reads giving through mercy first [L1].';
  const reply = (input) => async () => ({ ok: true, status: 200, json: async () => ({ content: [{ type: 'tool_use', input }], usage: { input_tokens: 2000, output_tokens: 600 } }) });
  const env = { TEXT: db, ANTHROPIC_API_KEY: 'k', ANSWER_MONTHLY_USD: '100' };

  let res = await expand(env, 7, { lookup, fetcher: reply({ text: long, verses: [{ ref: 'Matthew 23:23' }] }) });
  assert.equal(res.mode, 'written');
  assert.match(res.lens.text, /\n\nSo the library/);
  assert.match(res.lens.verses[0].text, /tithe of mint/);
  assert.equal(res.lens.points.L15.length > 0, true);
  res = await expand(env, 7, { lookup, fetcher: async () => { throw new Error('should not be called'); } });
  assert.equal(res.mode, 'bank');
  assert.equal(res.cost, 0);

  res = await expand(env, 8, { lookup });
  assert.equal(res.mode, 'none');
  deep.clear();
  res = await expand(env, 7, { lookup, fetcher: reply({ text: 'He said "tithe" [L15].' }) });
  assert.equal(res.mode, 'none');
  assert.ok(res.problems.some((p) => /quotation marks/.test(p)));
  assert.equal(deep.size, 0);                                         // a failed version is never kept

  // An answer with no short lens section can still be taken deeper.
  delete kept.answer.lens;
  let asked;
  res = await expand(env, 7, { lookup, fetcher: async (url, init) => { asked = init.body; return reply({ text: long })(); } });
  assert.equal(res.mode, 'written');
  assert.match(asked, /no short lens section/);
});

test('the bank: question normalising and closeness', () => {
  assert.equal(normQuestion('  Does GOD need blood to forgive?? '), 'does god need blood to forgive');
  assert.equal(cosine([1, 0], [1, 0]), 1);
  assert.equal(cosine([1, 0], [0, 1]), 0);
});

test('the pack: talks never go to the model, and repeat talks show once', () => {
  const item = (file, line, title = file) => ({ file, line, title, header: 'H', url: `u/${file}`, text: 't' });
  const r1 = {
    card: [item('c1', 1), item('c2', 1), item('c3', 1)],
    source: [item('s1', 1), item('s1', 1)],
    research: [item('r1', 1)],
    talk: [item('t1', 1, 'Ep 1'), item('t1', 9, 'Ep 1'), item('t2', 1, 'Ep 2')],
  };
  const { passages: p, talks } = packFor(r1, { source: [item('s2', 1)] });
  assert.deepEqual(p.map((x) => x.kind), ['card', 'card', 'source', 'source', 'research']);
  assert.deepEqual(p.map((x) => x.n), [1, 2, 3, 4, 5]);
  assert.deepEqual(talks.map((t) => t.title), ['Ep 1', 'Ep 2']);
});

test("the card's case file: held texts only, supporting and witness pins first", () => {
  const pin = (side, path, status = 'held') => ({ side, tier: side, title: path, path, phrase: 'p', status, snippet: `\u2026text of ${path}\u2026` });
  const got = casePassages([
    pin('against', 'christianity/Incoming/a.md'),
    pin('other', 'christianity/the-nazarenes.md'),
    pin('other', 'christianity/Incoming/w.md'),
    pin('for', 'gnosticism/thomas.md'),
    pin('for', 'christianity/Incoming/x.md', 'not held'),
    { side: 'for', ref: 'Matthew 9:13' },
  ]);
  assert.deepEqual(got.map((p) => p.file), ['gnosticism/thomas.md', 'christianity/Incoming/w.md', 'christianity/Incoming/a.md']);
  assert.equal(got[0].text, 'text of gnosticism/thomas.md');
  assert.ok(got.every((p) => p.kind === 'source' && p.header.startsWith('case file')));
});

test('routing: a topic by meaning, a bonus for its words, a near second', () => {
  const t = (id, asks) => ({ id, title: id, asks, evidence: [{ file: `christianity/Incoming/${id}.md`, phrase: 'p', what: 'w', text: 'held text' }] });
  const topics = [t('diet', 'fish, meat, vegetarian'), t('war', 'violence, sword'), t('hell', 'gehenna')];
  const vecs = [[1, 0, 0], [0.9, 0.436, 0], [0, 0, 1]];
  let s = routeScores('Did Jesus eat fish?', [0.6, 0.8, 0], vecs, topics);
  assert.equal(s[0].t.id, 'war');
  assert.equal(s[1].t.id, 'diet');                                  // 0.6 + the word bonus
  assert.deepEqual(pickTopics(s).map((p) => p.t.id), ['war']);       // diet is too far behind
  assert.deepEqual(pickTopics([{ t: topics[0], score: 0.7 }, { t: topics[1], score: 0.68 }]).map((p) => p.t.id), ['diet', 'war']);
  s = routeScores('What about pizza?', [0.1, -0.9, 0.1], vecs, topics);
  assert.deepEqual(pickTopics(s), []);                               // nothing close enough
  const ps = topicPassages(pickTopics(routeScores('fish', [1, 0, 0], vecs, topics)));
  assert.equal(ps[0].kind, 'source');
  assert.match(ps[0].header, /position evidence/);
});

test('POSITIONS: every topic has a strength, a position, a case against, an answer, a limit and held evidence', async () => {
  const { POSITIONS } = await import('../src/positions.js');
  assert.ok(POSITIONS.length > 0);
  for (const t of POSITIONS) {
    for (const f of ['asks', 'position', 'against', 'answer', 'limit']) assert.ok(t[f], `${t.id} has no ${f}`);
    assert.ok(['strong', 'leans', 'open', 'commitment'].includes(t.strength), `${t.id} strength`);
    assert.match(t.level, /^(foundation|cornerstone [1-7]|finding|open)$/, `${t.id} level`);
    assert.ok(!/["\u201c\u201d]/.test(t.position + t.against + t.answer + t.limit), `${t.id} has quotation marks`);
    assert.ok(!/^the library (concludes|reads|treats|judges)/i.test(t.position), `${t.id} opens with the library, not the claim`);
    assert.ok(t.evidence.length && t.evidence.every((e) => e.text.includes(e.phrase.replace(/\s+/g, ' '))), `${t.id} evidence`);
  }
});

test('talks pinned to a topic are listed first, and a talk-raised text is a quotable source', () => {
  const t = {
    title: 'T', evidence: [{ file: 'a/Incoming/x.md', phrase: 'p', what: 'w', text: 'held words' }],
    leads: [{ file: 'a/Incoming/y.md', phrase: 'q', what: 'bread with James', text: 'brake and gave to James the Just' }],
    talks: [{ title: 'Pinned', url: 'u1', speaker: 'Kam', brief: 'notes' }, { title: 'Ep 2', url: 'u2', speaker: 'Craig' }],
  };
  const pack = { talks: [{ title: 'Ep 1', url: 'a' }, { title: 'Ep 2', url: 'b' }, { title: 'Ep 3', url: 'c' }, { title: 'Ep 4', url: 'd' }] };
  addTalks(pack, [{ t }]);
  assert.deepEqual(pack.talks.map((k) => k.title), ['Pinned', 'Ep 2', 'Ep 1', 'Ep 3']);
  assert.equal(pack.talks[0].speakers, 'Kam');
  const ps = topicPassages([{ t }]);
  assert.equal(ps.length, 2);
  assert.equal(ps[1].kind, 'source');
  assert.match(ps[1].header, /raised in a talk/);
  // a topic with no talks changes nothing
  const plain = { talks: [{ title: 'Ep 1', url: 'a' }] };
  addTalks(plain, [{ t: { title: 'U', evidence: [] } }]);
  assert.deepEqual(plain.talks.map((k) => k.title), ['Ep 1']);
});

test('the diet topic carries its talk brief: our notes, with the checked table, and no transcript', async () => {
  const { POSITIONS } = await import('../src/positions.js');
  const diet = POSITIONS.find((p) => p.id === 'diet');
  const brief = diet.talks.find((k) => k.brief);
  assert.ok(brief && /Gospel Catch/.test(brief.title));
  assert.match(brief.brief, /Reads differently/);
  assert.doesNotMatch(brief.brief, /\*\*\[\d\d:\d\d\]\*\*/);   // no caption paragraphs
  assert.ok(diet.leads.some((l) => /James the Just/.test(l.text)));
});

test('an answer cut off for lack of room is never shown', async () => {
  const reply = (stop_reason) => async () => new Response(JSON.stringify({
    stop_reason, usage: { input_tokens: 10, output_tokens: 10 },
    content: [{ type: 'tool_use', name: 'answer', input: { answerable: true, short_answer: 'Half an ans' } }],
  }), { status: 200 });
  const env = { ANTHROPIC_API_KEY: 'k' };
  assert.equal((await callModel(env, 'q', [], reply('max_tokens'))).raw, null);
  assert.equal((await callModel(env, 'q', [], reply('tool_use'))).raw.short_answer, 'Half an ans');
});

test('/answer does not exist without the token', async () => {
  const env = { ASK_TOKEN: 'secret', LIMITER: { limit: async () => ({ success: true }) } };
  const ask = (headers) => worker.fetch(new Request('https://s/answer', { method: 'POST', headers, body: '{"q":"x"}' }), env);
  assert.equal((await ask({})).status, 404);
  assert.equal((await ask({ 'X-Ask-Token': 'wrong' })).status, 404);
  assert.equal((await worker.fetch(new Request('https://s/answer', { method: 'POST', body: '{}' }), {})).status, 404);
});

test('over budget, the reader gets the card and passages, and nothing is spent', async () => {
  const runs = [];
  const db = {
    batch: async () => [],
    prepare: (sql) => ({
      bind: () => ({
        first: async () => (/answer_spend/.test(sql) ? { usd: 0.33 } : null),
        run: async () => { runs.push(sql); return { meta: {} }; },
      }),
      all: async () => ({ results: [] }),
    }),
  };
  const res = { card: [{ file: 'questions/x.md', line: 1, title: 'Card', header: 'H', url: '#/x', text: 't', score: 0.6 }], source: [], research: [], talk: [] };
  const env = { TEXT: db, ANTHROPIC_API_KEY: 'k', AI: { run: async () => ({ data: [[1, 0]] }) } };
  const out = await answer(env, 'Does God need blood?', { search: async () => res });
  assert.equal(out.mode, 'fallback');
  assert.match(out.reason, /budget/);
  assert.equal(out.card.url, '#/x');
  assert.equal(runs.filter((s) => /answer_spend/.test(s)).length, 0);
});
