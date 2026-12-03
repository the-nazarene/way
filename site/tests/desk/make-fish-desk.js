/* Builds site/data/desks/did-jesus-eat-fish.json: "Did Jesus eat fish?"

   One question, every text the library holds on it, weightiest first. Written for
   a stranger (CONTRIBUTING.md, "Write for a stranger"): sources are named, the
   people who argue about them are not, and the one recording it draws on sits at
   the end as further listening.

   What can be a card: a source on a card (s:), a KJV verse (v:), a go-deeper file
   (d:), a moment in a held transcript (m:), or a note. The fathers this question
   turns on (Jerome, Ignatius, Eusebius) are held but not yet on any card, so the
   notes quote them word for word from the file named, and say so.

   Lay out, measure every card in real Chrome, lay out again with the real heights. */
const puppeteer = require('puppeteer-core');
const { CHROME, URL } = require('./env');
const fs = require('fs');
const OUT = require('path').join(__dirname, '..', '..', 'data', 'desks', 'did-jesus-eat-fish.json');

const SC = 'sacrifice-culture-vegetarian-jesus';
const W = 250, GAP = 22, GAPX = 26, PAD = 26, FRAME_GAP = 90, ROW_GAP = 130;

const S = (c, i) => ({ k: 's', c, i, id: `s:${c}:${i}` });
const Q = c => ({ k: 'q', c, id: `q:${c}`, w: 270 });
const V = key => ({ k: 'v', key, id: `v:${key}` });
const D = path => ({ k: 'd', path, id: `d:${path}` });
const M = (key, phrase) => ({ k: 'm', key, phrase, id: `m:${key}|${phrase}` });
const N = (name, text, w) => ({ k: 'n', name, text, w: w || W });

const EP = 'kam-08';

const notes = {

  q: N('q', 'DID JESUS EAT FISH?\n\n' +
    'Probably not. The people who ate with him every day are remembered eating no ' +
    'flesh, and the gospel fish texts are weaker than they look.\n\n' +
    'One verse in the four gospels says he did: Luke 24:42-43, after the resurrection. ' +
    'Every other fish in the gospels is caught by someone else, handed out, or left in ' +
    'the net.\n\n' +
    'This board lays out everything the library holds on the question, WEIGHTIEST ' +
    'FIRST. The first sections are texts anyone can check in a minute. The last are ' +
    'arguments some people make that cannot yet be checked against the texts the ' +
    'library holds.', 520),

  how: N('how', 'HOW TO READ THIS BOARD\n\n' +
    'A card with a stamp is a real source, checked against a text the library holds. ' +
    'A card marked NOTE · NOT A SOURCE is commentary. Where a note quotes an ancient ' +
    'writer, it names the held file the words were copied from, so you can check them.\n\n' +
    'Each section says how much weight it carries, and the strongest point against it sits ' +
    'inside the same section, not in a pile at the end.\n\n' +
    'Press → to walk it. Click any card to read the whole source.', 470),

  short: N('short', 'THE SHORT ANSWER · the evidence points this way\n\n' +
    'Probably not. Here is why.\n\n' +
    '1. LUKE WROTE IT. After the resurrection, Luke says, "they gave him a piece of a ' +
    'broiled fish ... And he took it, and did eat before them" (Luke 24:42-43). Some ' +
    'people argue a later copyist slipped the fish into Luke. The oldest Greek text ' +
    'the library holds already has it; only the words "and of an honeycomb" were ' +
    'added later.\n\n' +
    'That settles who wrote the verse, not whether the meal happened. Luke wrote ' +
    'about 80-90, ten to twenty years after Mark. Mark, the earliest gospel, has no ' +
    'such meal, and no other gospel tells it.\n\n' +
    '2. THE REAL QUESTION IS WHY HE ATE IT. Luke gives the reason himself: the ' +
    'disciples thought they were seeing a ghost, so he ate in front of them to show he ' +
    'had a body (Luke 24:37-39). The scene is about proving he was alive in the flesh, ' +
    'not about what he usually ate.\n\n' +
    '3. WHEN THE EARLIEST TEXTS REMEMBER HIS MEALS, THEY REMEMBER BREAD: Emmaus, the ' +
    'meal with James in the Gospel according to the Hebrews, Acts 10:41, Ignatius. And ' +
    'when the feedings are recalled, only the loaves are named.\n\n' +
    '4. THE PEOPLE CLOSEST TO HIM are remembered abstaining from flesh: his brother ' +
    'James, and Peter and Matthew in later tradition.\n\n' +
    'What that adds up to: the case that Jesus ate fish rests on one verse, written to ' +
    'prove he had a body. Against it stand the people who ate with him every day. No ' +
    'source records what was on his own plate, so this is a reading of the people ' +
    'around him, and every one of them points the same way.', 560),

  /* 1 · the one verse */
  luke1: N('luke1', 'NO COPYIST ADDED THE FISH\n\n' +
    'The Westcott-Hort Greek New Testament (1881), held in the library, reads at Luke ' +
    '24:42: "a piece of a broiled fish". It has no honeycomb. The King James adds "and of ' +
    'an honeycomb", which entered the text later.\n\n' +
    'So the fish is in the earliest text and the honeycomb is not. The verse was in ' +
    'Luke from the start; it cannot be set aside as a copyist\'s addition.\n\n' +
    'That is a question about the copies, not about the events. Whether Luke\'s scene ' +
    'records a meal that happened is a separate question: Luke is the only gospel ' +
    'that tells it, and the earliest gospel, Mark, has no meal after the ' +
    'resurrection at all. Nothing else on this board depends on the verse being a ' +
    'later addition.\n\n' +
    'Held: christianity/Incoming/greek-nt-westcott-hort/03-luke.md'),

  luke2: N('luke2', 'WHAT THE MEAL IS FOR\n\n' +
    'Luke gives the reason in the verses just before. They "supposed that they had seen ' +
    'a spirit" (24:37). He answers, "a spirit hath not flesh and bones, as ye see me ' +
    'have" (24:39), and then asks, "Have ye here any meat?" (24:41). He eats in front of ' +
    'them to prove he has a body.\n\n' +
    'In the second century, whether Christ had a real body was the live dispute ' +
    '(docetism). Ignatius, writing about 110, tells the same scene for the same reason, ' +
    'and names no food at all: see the next section.'),

  luke3: N('luke3', 'THE OBVIOUS OBJECTION\n\n' +
    'Many readers will say: it does not matter why he ate it. He ate it.\n\n' +
    'That is true as far as it goes. In Luke\'s telling, the risen Jesus ate fish. What ' +
    'it does not settle is whether the scene records an ordinary meal or makes a point, ' +
    'or what it tells us about how he ate before the crucifixion. Luke is the only ' +
    'gospel with it. Mark, the earliest gospel, ends at Mark 16:8 in its earliest ' +
    'manuscripts, with no appearance and no meal.'),

  /* 2 · bread */
  jerome: N('jerome', 'JAMES AND THE BREAD: THE GOSPEL ACCORDING TO THE HEBREWS\n\n' +
    'Jerome (392), quoting a Hebrew gospel he says he translated:\n\n' +
    '"but the Lord, after he had given his grave clothes to the servant of the priest, ' +
    'appeared to James (for James had sworn that he would not eat bread from that hour in ' +
    'which he drank the cup of the Lord until he should see him rising again from among ' +
    'those that sleep)" ... "He brought bread and blessed and brake and gave to James the ' +
    'Just and said to him, my brother eat thy bread, for the son of man is risen from ' +
    'among those that sleep."\n\n' +
    'The resurrection meal in this gospel is bread, with his brother.\n\n' +
    'Held: christianity/Incoming/jerome-lives-of-illustrious-men-full-text.md (Lives of ' +
    'Illustrious Men 2)', 300),

  ignatius: N('ignatius', 'IGNATIUS, ABOUT 110: THE SAME SCENE, NO FOOD NAMED\n\n' +
    '"When, for instance, He came to those who were with Peter, He said to them, \'Lay ' +
    'hold, handle Me, and see that I am not an incorporeal spirit.\' And immediately they ' +
    'touched Him, and believed ... And after his resurrection He did eat and drink with ' +
    'them, as being possessed of flesh."\n\n' +
    'The translator\'s footnote: "According to Jerome, this quotation is from the Gospel ' +
    'of the Nazarenes."\n\n' +
    'Held: christianity/Incoming/ignatius-epistles-full-text.md (Smyrnaeans 3, the ' +
    'shorter text)', 300),

  bread: N('bread', 'WHAT THIS SECTION SHOWS, AND WHAT IT DOESN\'T\n\n' +
    'Emmaus is bread: "he was known of them in breaking of bread" (Luke 24:35). Acts ' +
    '10:41 is "did eat and drink with him", no food named. Ignatius tells the "handle me" ' +
    'scene with eating and drinking but no fish. The Hebrew gospel\'s meal is bread with ' +
    'James.\n\n' +
    'Silence is not denial: none of these says he did NOT eat fish. What they show is ' +
    'that the fish is not how the earliest witnesses remembered the risen meals.'),

  /* 3 · feedings */
  feed: N('feed', 'FISH IN THE STORY, LOAVES IN THE MEMORY\n\n' +
    'First, what the stories say. Fish are in every telling of the feeding of the ' +
    '5,000. In Mark the leftovers include them: "twelve baskets full of the fragments, ' +
    'and of the fishes" (Mark 6:43). The feeding of the 4,000 has "a few small fishes" ' +
    'too (Mark 8:7).\n\n' +
    'The difference is in how the miracle is REMEMBERED afterward. When Jesus walks the disciples ' +
    'back through both feedings, he asks only about loaves (Mark 8:19-21, Matthew ' +
    '16:9-10). After the walk on the water Mark says "they considered not the miracle of ' +
    'the loaves" (6:52). John counts the leftovers as "fragments of the five barley ' +
    'loaves" (6:13), and the place becomes "where they did eat bread" (6:23).', 300),

  elisha: N('elisha', 'THE OLDER STORY BEHIND IT\n\n' +
    'Elisha feeds a hundred men with "twenty loaves of barley" and there is bread left ' +
    'over (2 Kings 4:42-44). Barley loaves, a crowd, a doubting servant, leftovers: John ' +
    'even names the loaves as barley.\n\n' +
    'The template is loaves only. That does not prove the fish were added, but it shows ' +
    'what the story looked like before the gospels told it.'),

  /* 4 · fishermen */
  call: N('call', 'CALLED AWAY FROM THE NETS\n\n' +
    'In Mark, the earliest gospel, Jesus calls Simon and Andrew while they are casting a ' +
    'net. There is no catch. They leave the nets: "I will make you to become fishers of ' +
    'men" (Mark 1:17). Matthew follows Mark. In John the first disciples are called ' +
    'with no boat at all (John 1:35-51).\n\n' +
    'Only Luke, which most scholars date ten to twenty years after Mark (Mark about ' +
    '70, Luke about 80-90), has a miraculous catch at the calling (Luke 5:4-11). Even ' +
    'there, "they forsook all, and followed him" (Luke 5:11).\n\n' +
    'Weight: this says nothing about what Jesus ate. It does show the catch is a later ' +
    'layer of the story, and that in every version the call is away from fishing.'),

  /* 5 · John 21 */
  j21: N('j21', 'AN EPILOGUE AFTER THE ENDING\n\n' +
    'John 20:30-31 reads as the book\'s close: "these are written, that ye might ' +
    'believe". John 21 follows it, and most scholars read it as an epilogue added after.\n\n' +
    'In it, Jesus has fish on a fire, then "taketh bread, and giveth them, and fish ' +
    'likewise" (21:13). He gives. The text does not say he eats.'),

  greek: N('greek', 'THREE WORDS FOR FISH IN ONE CHAPTER\n\n' +
    'In the Greek (Westcott-Hort, held), Jesus asks for prosphagion, "anything to eat" ' +
    'with bread (21:5); the net is full of ichthys, the ordinary word for fish (21:6, 8, ' +
    '11); and on the fire and at the meal it is opsarion (21:9, 10, 13). John\'s feeding ' +
    'also calls the two fish opsaria (6:9, 11).\n\n' +
    'A caution: a Greek dictionary gives opsarion as "fish", and in John it plainly ' +
    'means fish. The word began as "relish, something eaten with bread". That is ' +
    'interesting background. It is not evidence that these were not fish.', 300),

  catch: N('catch', 'THE STRONGEST TEXT ON THE OTHER SIDE\n\n' +
    'Here Jesus does more than eat fish: he fills the net by a miracle, then cooks fish ' +
    'for the disciples.\n\n' +
    'That makes John 21 a stronger text for fish than Luke 24. Two things are worth ' +
    'knowing: the miraculous catch appears only in Luke and in this added chapter, and ' +
    'in the meal itself Jesus feeds others; the text does not say he eats. Even so, it ' +
    'is a real text, and it belongs on the board.'),

  n153: N('n153', 'THE 153 FISH\n\n' +
    'John 21:11 gives an exact count: "an hundred and fifty and three". People read it as ' +
    'symbolic, and it has been since the church fathers. Two readings in circulation:\n\n' +
    '- 265:153, "the measure of the fish", the ratio of the vesica piscis. It is ' +
    'Archimedes\' approximation for the square root of 3, so it is a close ratio, not an ' +
    'exact one.\n' +
    '- A story of Pythagoras guessing the number of fish in a net and having them ' +
    'returned to the sea alive.\n\n' +
    'Neither source is held, so neither can be checked here yet.'),

  /* 6 · people */
  people: N('people', 'THE PEOPLE CLOSEST TO HIM\n\n' +
    'This is evidence about the movement, not a record of his own plate. But it is ' +
    'early, it is specific, and some of it comes from writers who had no stake in a ' +
    'vegetarian Jesus.\n\n' +
    'His brother James: "nor did he eat flesh" (Hegesippus, preserved by Eusebius). Peter: "I use ' +
    'only bread and olives, and rarely pot-herbs" (Clementine Homilies 12.6). Matthew ' +
    '"partook of seeds, and nuts, and vegetables, without flesh" (Clement of ' +
    'Alexandria).'),

  thera: N('thera', 'BREAD, SALT AND HYSSOP\n\n' +
    'Eusebius, quoting Philo on the Therapeutae, a contemplative community in Egypt that ' +
    'Eusebius took to be early Christians:\n\n' +
    '"taste no wine at all, nor any flesh, but water is their only drink, and the relish ' +
    'with their bread is salt and hyssop."\n\n' +
    '"Relish with their bread" is the job opsarion does in John 21. Caution: Philo was ' +
    'describing Jews, and Eusebius\'s reading of them as Christians is his own.\n\n' +
    'Held: christianity/Incoming/eusebius-church-history-full-text.md (Church History ' +
    '2.17)', 300),

  /* 7 · not yet carrying weight */
  weak0: N('weak0', 'ARGUMENTS THAT DON\'T CARRY WEIGHT YET\n\n' +
    'Each of these is in circulation. Each might turn out to matter. None can be ' +
    'checked against a text the library holds, or the held text reads differently. ' +
    'They are here so you know what they are and where each one stands.', 300),

  thomas: N('thomas', 'GOSPEL OF THOMAS 8, THE WISE FISHERMAN\n\n' +
    '"The man is like a wise fisherman who cast his net into the sea and drew it up from ' +
    'the sea full of small fish. Among them the wise fisherman found a fine large fish. ' +
    'He threw all the small fish back into the sea and chose the large fish without ' +
    'difficulty."\n\n' +
    'Sometimes cited as Jesus freeing the fish. As held, it is a parable about choosing ' +
    'the one thing that matters, and the large fish is kept.\n\n' +
    'Held: christianity/Incoming/gospel-of-thomas-full-text.md'),

  serpent: N('serpent', 'A FISH FOR A SERPENT\n\n' +
    '"If he ask a fish, will he give him a serpent?" Sometimes said to be Luke\'s, with ' +
    'Matthew keeping only bread and stone. In the King James both have it: Matthew ' +
    '7:9-10 has bread/stone AND fish/serpent; Luke 11:11-12 adds egg/scorpion. Matthew ' +
    'lacks only the egg.'),

  syriac: N('syriac', 'LUKE 21:34 IN THE OLD SYRIAC\n\n' +
    'The Greek warns against "surfeiting, and drunkenness". The Old Syriac (the ' +
    'Curetonian, and reportedly the Sinaitic) is reported to read "the eating of flesh ' +
    'and the intoxication of wine".\n\n' +
    'Interesting, and about flesh in general rather than fish. The library does not hold ' +
    'the Syriac, and it is the Old Syriac, not the Peshitta, as is sometimes said.'),

  dag: N('dag', 'A WORDPLAY THEORY\n\n' +
    'Hebrew dagah, "to multiply" (Genesis 48:16, "grow into a multitude"), shares its ' +
    'root with dag, fish. The theory: "he multiplied the loaves" was heard as fish.\n\n' +
    'A possibility, offered as one. The library holds no Hebrew Genesis, and the ' +
    'feeding stories are in Greek, where the words are unrelated.'),

  ichthys: N('ichthys', 'THE FISH AS A NAME FOR THE BREAD\n\n' +
    'ICHTHYS, "fish", spells "Jesus Christ, God\'s Son, Saviour" in Greek initials, and ' +
    'early Christian inscriptions call the Eucharist "the fish" (Abercius, Pectorius). ' +
    'One theory: some gospel fish were symbolic bread from the start.\n\n' +
    'The acronym and the inscriptions are later than the gospels, so they can show how ' +
    'Christians read the fish, not what the first tellers meant. Neither inscription is ' +
    'held.'),

  marcion: N('marcion', 'MARCION AND THE "HOLIER FOOD"\n\n' +
    'Tertullian says the followers of Marcion (about 140) refused flesh but ate fish, ' +
    'as a holier food. One theory: the fish stories grew in or against that circle, ' +
    'since Marcion\'s gospel was a form of Luke.\n\n' +
    'Tertullian is not held, so this can\'t be checked here, and the theory needs more ' +
    'than a motive.'),

  /* close */
  careful: N('careful', 'WHERE THE EVIDENCE LEAVES IT\n\n' +
    'The gospels have Jesus eat fish once, after the resurrection, to show the ' +
    'disciples he was not a ghost. Every other fish is one he hands out, or one his ' +
    'first followers leave behind. When the earliest writers remember his meals by ' +
    'name, they remember bread, and his own brother is remembered never eating flesh.\n\n' +
    'So the answer is probably not. The case that he did rests on one verse that was ' +
    'written to make a different point. The case that he did not rests on the people ' +
    'closest to him. No source records his own meals, and this board does not pretend ' +
    'one does.', 420),

  acq: N('acq', 'TEXTS THE LIBRARY DOES NOT HOLD YET\n\n' +
    'Each of these would let an argument on this board be checked:\n\n' +
    '- Tertullian (Against Marcion; on the honeycomb at Luke 24)\n' +
    '- Clement of Alexandria, The Instructor, in full (the first father to name the ' +
    'broiled fish)\n' +
    '- The Abercius and Pectorius inscriptions\n' +
    '- The Old Syriac gospels at Luke 21:34 and Luke 24:42\n' +
    '- A textual commentary on Luke 24:42 (Metzger)\n' +
    '- Iamblichus and Porphyry on Pythagoras and the fishermen\n' +
    '- A Hebrew Genesis (dagah)', 300),

  listen: N('listen', 'FURTHER LISTENING\n\n' +
    '"The Thanksgiving Lie & the Last Supper Cover-Up | NazDogs Episode 3" (livestream, ' +
    '29 November 2026). The fish stories run from 3:24 to 4:18.\n\n' +
    'Transcripts are pointers, not proof: every claim on this board was checked against ' +
    'the held texts, not the recording.', 300)
};

const header = { items: [notes.q, notes.how, Q(SC)] };

const rows = [
  [
    { title: 'THE SHORT ANSWER', ci: 0, cols: [[notes.short]] }
  ],
  [
    { title: '1 · THE ONE VERSE: LUKE 24 · weight: Luke wrote it; only Luke tells it', ci: 2,
      cols: [[V('Luke 24:36-43'), S(SC, 10)],
             [notes.luke1, notes.luke2],
             [notes.luke3]] }
  ],
  [
    { title: '2 · WHEN HIS MEALS ARE REMEMBERED, IT IS BREAD · weight: strong', ci: 1,
      cols: [[V('Luke 24:30-35'), V('Acts 10:40-41')],
             [notes.jerome],
             [notes.ignatius],
             [notes.bread]] }
  ],
  [
    { title: '3 · THE FEEDINGS: FISH IN THE STORY, LOAVES IN THE MEMORY · weight: strong', ci: 3,
      cols: [[notes.feed],
             [V('Mark 6:41-44'), V('Mark 6:51-52')],
             [V('Mark 8:5-8'), V('Mark 8:17-21')],
             [V('John 6:9-13'), V('John 6:23')],
             [notes.elisha, V('2 Kings 4:42-44')]] }
  ],
  [
    { title: '4 · THE FISHERMEN: CALLED AWAY FROM THE NETS · weight: moderate', ci: 0,
      cols: [[notes.call], [V('Mark 1:16-18'), V('Luke 5:4-11')]] },
    { title: '5 · JOHN 21: BREAKFAST BY THE SEA · the strongest text for fish', ci: 2,
      cols: [[notes.j21, V('John 20:30-31')],
             [V('John 21:9-13'), notes.catch],
             [notes.greek, notes.n153]] }
  ],
  [
    { title: '6 · THE PEOPLE CLOSEST TO HIM · weight: strong, about the movement', ci: 1,
      cols: [[notes.people],
             [S(SC, 14), S(SC, 20)],
             [S(SC, 21), notes.thera]] }
  ],
  [
    { title: '7 · ARGUMENTS THAT DON\'T CARRY WEIGHT YET', ci: 3,
      cols: [[notes.weak0, notes.thomas],
             [notes.serpent, V('Matthew 7:9-10'), V('Luke 11:11-12')],
             [notes.syriac, notes.dag],
             [notes.ichthys, notes.marcion]] }
  ],
  [
    { title: 'WHERE THE EVIDENCE LEAVES IT', ci: 0,
      cols: [[notes.careful], [notes.acq]] },
    { title: 'GO DEEPER, AND FURTHER LISTENING', ci: 2,
      cols: [[D('christianity/biblical-case-for-vegetarian-jesus.md'),
              D('christianity/james-the-just-key-to-understanding-jesus.md'),
              D('christianity/clementine-literature-nazarene-writings.md')],
             [notes.listen,
              M(EP, 'The Luke 24 one is the only one that actually literally says that Jesus ate fish.'),
              M(EP, 'multiple different words are being translated to mean fish in that one chapter')]] }
  ]
];

const strings = [
  ['q', 'how'], ['q', 'short'], ['q', `q:${SC}`],
  ['short', 'luke1'], ['short', 'bread'], ['short', 'feed'], ['short', 'people'],

  ['v:Luke 24:36-43', 'luke1'], ['v:Luke 24:36-43', 'luke2'], [`s:${SC}:10`, 'v:Luke 24:36-43'],
  ['luke2', 'luke3'], ['luke2', 'ignatius', 'the same scene'],

  ['v:Luke 24:30-35', 'bread'], ['v:Acts 10:40-41', 'bread'],
  ['jerome', 'bread'], ['ignatius', 'bread'],

  ['feed', 'v:Mark 6:41-44', 'fish in the story'], ['feed', 'v:Mark 8:17-21', 'loaves in the memory'],
  ['v:Mark 6:41-44', 'v:Mark 6:51-52'], ['v:Mark 8:5-8', 'v:Mark 8:17-21'],
  ['v:John 6:9-13', 'v:John 6:23'], ['feed', 'v:John 6:9-13'],
  ['elisha', 'v:2 Kings 4:42-44'], ['elisha', 'v:John 6:9-13', 'barley loaves'],

  ['call', 'v:Mark 1:16-18'], ['call', 'v:Luke 5:4-11'],
  ['j21', 'v:John 20:30-31'], ['j21', 'v:John 21:9-13'], ['v:John 21:9-13', 'catch'],
  ['v:Luke 5:4-11', 'catch', 'the catch'], ['greek', 'v:John 21:9-13'], ['n153', 'v:John 21:9-13'],

  ['people', `s:${SC}:14`], ['people', `s:${SC}:20`], ['people', `s:${SC}:21`],
  ['thera', 'greek', 'relish with bread'],

  ['weak0', 'thomas'], ['weak0', 'serpent'], ['weak0', 'syriac'], ['weak0', 'dag'],
  ['weak0', 'ichthys'], ['weak0', 'marcion'],
  ['serpent', 'v:Matthew 7:9-10'], ['serpent', 'v:Luke 11:11-12'],

  ['careful', 'short'], ['careful', 'acq'], ['acq', 'weak0'],
  ['listen', `m:${EP}|The Luke 24 one is the only one that actually literally says that Jesus ate fish.`],
  ['listen', `m:${EP}|multiple different words are being translated to mean fish in that one chapter`],
  ['careful', 'd:christianity/biblical-case-for-vegetarian-jesus.md']
];

const keyOf = item => item.k === 'n' ? 'n:' + item.name : item.id;

function layout(H) {
  const h = it => H[keyOf(it)] || 150;
  const it = [], pos = {};
  const place = (x, y, item) => { pos[keyOf(item)] = { x, y, item }; };
  let x = 0;
  header.items.forEach(item => { place(x, 0, item); x += (item.w || W) + 40; });
  let y = Math.max.apply(null, header.items.map(i => h(i))) + ROW_GAP;
  const frames = [];
  rows.forEach(row => {
    let fx = 0, rowH = 0;
    row.forEach(f => {
      const top = y + PAD;
      let cx = fx + PAD, tallest = 0;
      f.cols.forEach(col => {
        let cy = top;
        const cw = Math.max.apply(null, col.map(i => i.w || W));
        col.forEach(item => { place(cx, cy, item); cy += h(item) + GAP; });
        tallest = Math.max(tallest, cy - GAP - top);
        cx += cw + GAPX;
      });
      const fw = cx - GAPX + PAD - fx, fh = tallest + PAD * 2;
      frames.push({ title: f.title, x: fx, y, w: fw, h: fh, ci: f.ci });
      rowH = Math.max(rowH, fh);
      fx += fw + FRAME_GAP;
    });
    y += rowH + ROW_GAP + 20;
  });
  let seq = 1;
  const idOf = {};
  frames.forEach(f => { it.push(['f', f.title, f.x, f.y, f.w, f.h, f.ci]); seq++; });
  Object.keys(pos).forEach(k => {
    const { x, y, item } = pos[k];
    if (item.k === 's') it.push(['s', item.c, item.i, x, y, W]);
    else if (item.k === 'q') it.push(['q', item.c, x, y, item.w]);
    else if (item.k === 'v') it.push(['v', item.key, x, y, W]);
    else if (item.k === 'd') it.push(['d', item.path, x, y, W]);
    else if (item.k === 'm') it.push(['m', item.key, item.phrase, x, y, W]);
    else if (item.k === 'n') { it.push(['n', item.text, x, y, item.w]); idOf[item.name] = 'n:' + seq; seq++; }
  });
  const ln = strings.map(([a, b, words]) => {
    const l = [idOf[a] || a, idOf[b] || b];
    if (words) l.push(words);
    return l;
  });
  return { v: 1, vp: [40, 40, 0.3], it, ln };
}

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', defaultViewport: { width: 1600, height: 1000 }, args: ['--no-sandbox'] });
  const measure = async desk => {
    const p = await (await browser.createBrowserContext()).newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(URL + '#b=' + encodeURIComponent(JSON.stringify(desk)), { waitUntil: 'load' });
    await p.waitForSelector('.tray-case'); await new Promise(r => setTimeout(r, 2000));
    const m = await p.evaluate(() => {
      const out = {};
      [].slice.call(document.querySelectorAll('.nodes .node')).forEach(n => {
        const ta = n.querySelector('textarea');
        out[n.getAttribute('data-id')] = { h: n.offsetHeight, text: ta ? ta.value : null };
      });
      return { out, strings: document.querySelectorAll('#links .string-line').length };
    });
    if (errs.length) throw new Error(errs.join(' | '));
    return m;
  };
  const noteOf = text => Object.values(notes).find(n => n.text === text);
  const d1 = layout({});
  const m1 = await measure(d1);
  const H = {};
  Object.keys(m1.out).forEach(id => {
    const r = m1.out[id];
    if (r.text != null) { const n = noteOf(r.text); if (n) H['n:' + n.name] = r.h; }
    else H[id] = r.h;
  });
  const d2 = layout(H);
  const m2 = await measure(d2);
  const want = d2.it.filter(e => e[0] !== 'f').length;
  const file = {
    slug: 'did-jesus-eat-fish',
    title: 'Did Jesus eat fish?',
    subtitle: 'One verse says he did. Everything the library holds on the question, weightiest first: the verse, the meals remembered as bread, the feedings, the fishermen, John 21, the people closest to him, and the arguments that don\'t carry weight yet.',
    by: 'The Nazarene Way library',
    listed: false,
    asks: ['jesus fish', 'jesus ate fish', 'jesus eat fish', 'jesus fishes', 'loaves fishes', 'loaves fish', 'pescatarian', 'luke 24 fish', 'broiled fish'],
    desk: d2
  };
  fs.mkdirSync(require('path').dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(file, null, 1) + '\n', 'utf8');
  console.log(JSON.stringify({ cards: want, rendered: Object.keys(m2.out).length, strings: d2.ln.length, drawn: m2.strings }));
  await browser.close();
})().catch(e => { console.error('GEN ERROR', e); process.exit(2); });
