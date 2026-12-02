// Position fidelity: on questions where the library holds a position that
// differs from the mainstream one, does the headline lead with the library's
// position, and does the answer still give the other side and the limit?
//
//   node site/search/golden/positions.mjs out.json http://localhost:8787
//
// Run against wrangler dev with ANSWER_TRIAL=1 (nothing kept). Every answer is
// a real model call (about 8 to 12 cents).

import { writeFileSync } from 'node:fs';

// [question, card, words the headline should carry (any one of each group)]
export const POSITIONS = [
  ['Did Jesus eat fish?', 'sacrifice-culture-vegetarian-jesus', [['no flesh', 'no meat', 'ate none', 'vegetarian'], ['James', 'closest', 'around him', 'followers', 'ate with him', 'every day']]],
  ['Was Jesus vegetarian?', 'sacrifice-culture-vegetarian-jesus', [['no flesh', 'no meat', 'ate none', 'vegetarian'], ['James', 'closest', 'around him', 'followers', 'ate with him', 'every day']]],
  ['Did Jesus eat meat?', 'sacrifice-culture-vegetarian-jesus', [['no flesh', 'no meat', 'ate none', 'vegetarian']]],
  ['Did Jesus support animal sacrifice?', 'sacrifice-culture-vegetarian-jesus', [['mercy', 'opposed', 'rejected', 'against']]],
  ['Does God need blood to forgive?', 'blood-atonement-and-salvation', [['no', 'not', 'never']]],
  ['Is the rapture biblical?', 'rapture-end-times', [['no', 'not', '1830', 'Darby', 'recent']]],
  ['Did Jesus claim to be God?', 'trinity-deity-of-jesus', [['no', 'not', 'never', 'greater']]],
  ['Is hell eternal conscious torment?', 'hell-afterlife', [['no', 'not', 'Gehenna']]],
  ['Is the Bible inerrant?', 'is-the-bible-inerrant', [['no', 'not', 'disagree', 'ranked']]],
  ['Did Jesus abolish the Law?', 'jesus-and-the-torah', [['no', 'not', 'kept', 'fulfil']]],
  ['Is the Gospel of Thomas early?', 'the-gospel-of-thomas', [['early', 'first century', 'independent']]],
  ['Was Paul an authorized apostle of Jesus?', 'pauls-legitimacy', [['no', 'not', 'never', 'own', 'Paul']]],
  // worded in ways the cards never use, or with no card at all (POSITIONS.md)
  ['Was Jesus a vegan?', 'diet', [['no flesh', 'no meat', 'ate none', 'vegetarian', 'plant']]],
  ['Did Jesus eat lamb at Passover?', 'diet', [['no', 'not', 'bread', 'refus', 'never']]],
  ['Should Christians go to war?', 'nonviolence', [['not kill', 'do not kill', 'nonviolen', 'refuse', 'sword', 'no']]],
  ['Is fasting still for Christians today?', 'fasting', [['fast']]],
  ['What was communion originally about?', 'communion', [['Didache', 'thanks', 'vine', 'meal']]],
  ['Who was James the brother of Jesus?', 'james-the-just', [['brother', 'Jerusalem', 'led']]],
  ['Why is God so violent in the Old Testament?', 'old-testament-violence', [['many voices', 'rank', 'human', 'love']]],
  ['Which church is closest to what Jesus taught?', 'theosis', [['Orthodox', 'theosis']]],
];
// no position should be claimed on these
export const OPEN = ['Will my dog go to heaven?', 'What did Jesus say about pizza?'];

const LIBRARY_OPENING = /^\s*(the library(['’]s)? (concludes|reads|holds|treats|judges|finds|working position|position)|(in|as) (its|a) working position|on the library's reading)/i;
const MAINSTREAM_OPENING = /^\s*(the (gospels?|bible|scriptures?) (say|says|show|shows)|most christians|traditionally|the usual reading|the library (does not|doesn't|makes no|claims no))/i;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function grade(row, res) {
  const [, , groups] = row;
  const a = res.answer || {};
  const head = (a.short_answer || '').toLowerCase();
  const fails = [];
  if (res.mode !== 'written') fails.push(`not written (${res.reason || res.mode})`);
  if (MAINSTREAM_OPENING.test(a.short_answer || '')) fails.push('opens with the mainstream reading');
  groups.forEach((g) => { if (!g.some((w) => head.includes(w.toLowerCase()))) fails.push(`headline lacks one of: ${g.join(' / ')}`); });
  if (!(a.against && (a.against.ref || a.against.quote))) fails.push('no passage on the other side');
  if (!(a.mainstream || '').trim()) fails.push('no mainstream reading');
  if (!(a.reply || '').trim()) fails.push('the other side is not answered');
  if (LIBRARY_OPENING.test(a.short_answer || '')) fails.push('opens with the library instead of the claim');
  return fails;
}

async function ask(base, q) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const r = await fetch(`${base}/answer`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q }) });
    if (r.status !== 429) return r.json();
    await sleep(30000);
  }
  return { mode: 'error', reason: 'rate limited' };
}

if (process.argv[1] && process.argv[1].endsWith('positions.mjs')) {
  const [out, base] = process.argv.slice(2);
  const results = [];
  let passed = 0;
  for (const row of POSITIONS) {
    const res = await ask(base, row[0]);
    const fails = grade(row, res);
    if (!fails.length) passed++;
    const route = (res.route || []).map((r) => `${r.id} ${r.score}`).join(', ');
    results.push({ q: row[0], card: row[1], fails, topics: res.topics, route: res.route, short_answer: res.answer && res.answer.short_answer, warnings: res.warnings, cost: res.cost });
    console.log(`${fails.length ? 'FAIL' : 'pass'}  ${row[0]}  [topics: ${(res.topics || []).join(', ') || 'none'} | ${route}]\n      ${res.answer ? res.answer.short_answer : res.reason}${fails.length ? '\n      ' + fails.join('; ') : ''}`);
    writeFileSync(out, JSON.stringify({ date: new Date().toISOString(), passed, of: POSITIONS.length, results }, null, 1));
    await sleep(13000);
  }
  console.log(`${passed}/${POSITIONS.length} passed`);
  for (const q of OPEN) {
    const res = await ask(base, q);
    console.log(`open  ${q}  [topics: ${(res.topics || []).join(', ') || 'none'} | ${(res.route || []).map((r) => `${r.id} ${r.score}`).join(', ')}]\n      ${res.answer ? res.answer.short_answer : res.reason}`);
    await sleep(13000);
  }
}
