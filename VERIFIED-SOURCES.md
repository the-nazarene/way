# Verified Sources — what may be quoted as ground truth

**The one list that answers "can I quote this?"** Every file here has been opened, its edition named, and its contents checked against the 2026-10-07 source audit (`SOURCE-AUDIT.md`). An AI assistant or a person working in this repo may quote a Tier 1 or Tier 2 file directly, with the translator named, and treat it as settled. **Anything not on this list is not a source** — it is our reading of a source, and it has to be checked against one of these before it is said out loud.

This is the companion to the Source Hierarchy in `CLAUDE.md`. The hierarchy says what *kind* of evidence outranks what. This page says which *files* actually hold that evidence, and which we only talk about.

---

## The rules

1. **Quote only from Tier 1 and Tier 2 files, and name the translator.** "Gospel of Thomas 113 (Lambdin)." The translation is part of the citation, because the wording differs between translations and someone will be holding a different one.
2. **Tier 2 is excerpts.** Quote only what is already in the file. If the passage you want isn't there, it isn't ours to quote yet — see *Adding a text* below.
3. **Tier 3 is a reconstruction.** Say so every time. Q has no manuscript.
4. **Tier 4 is disputed.** Never cite it as an ancient text. It can be discussed; it cannot be evidence.
5. **Not held means no quotation marks.** Josephus, Tertullian and the rest are real and citable at reference level ("Josephus, *Antiquities* 20.9.1, records the death of James"). The words themselves stay out of quotation marks until the text is in the repo.
6. **Research files, cliff notes, cards, the site, and transcripts are not sources.** They are ours. When one of them quotes a primary text, the quotation is only as good as the Tier 1/2 file behind it — go to that file.
7. **Cite the distinctive phrase, not the line number.** Line numbers shift the day someone edits a header. A phrase greps forever.
8. **A zero-hit grep is evidence, not a verdict.** Two files on this list defeat exact-phrase search (noted below). Confirm with two fragments before calling anything fabricated.

---

## Tier 1 — Verified full texts (quote directly)

| Text | File | Translation / edition | Rights | Audit status | Read this first |
|---|---|---|---|---|---|
| **The Bible, all 66 books (the red text, the prophets, Acts, Paul, Hebrews)** | `christianity/Incoming/kjv/` — one file per book, one verse per line | King James Version (1611; 1769 Oxford text), Project Gutenberg #10, imported by `scripts/import-kjv.py` 2026-10-09 | Public domain | Held; spot-checked at import (Matthew 9:13, Luke 17:21, Hosea 6:6, Hebrews 9:22, Jeremiah 33:18, Luke 22:37, Psalm 119:176); not yet audited verse-by-verse | Cite as "(KJV)" and quote the file's wording. Where a modern translation differs in a way that matters (Hosea 6:6 "mercy" / "steadfast love"), say so where you cite it. The KJV prints the Comma Johanneum (1 John 5:7) and Mark 16:9-20; both are in the file and both are flagged on the cards |
| **Greek New Testament, all 27 books** | `christianity/Incoming/greek-nt-westcott-hort/` (one file per book, one verse per line) | B. F. Westcott and F. J. A. Hort, *The New Testament in the Original Greek* (Macmillan, 1881); Maurice A. Robinson's electronic text, https://github.com/byztxt/greektext-westcott-hort (`textonly/`, commit 91473892, 2017-05-23), converted to Greek letters by `scripts/import-westcott-hort.py` 2026-10-26 | Public domain (the repo's README: "License? Public Domain. Copy freely.") | Held; spot-checked at import (Matthew 28:19, Mark 1:1, 7:19, 16:8-9, John 1:18, 7:53, Luke 23:34, 1 John 5:7); not compared line by line with a scan of the 1881 printing | **Unaccented lower-case Greek**: grep `καθαριζων`, not `καθαρίζων`. WH's `[ ]` (doubtful) and `[[ ]]` (not original, kept) are as printed: Mark 16:9-20, John 7:53-8:11 and Luke 23:34a are in `[[ ]]`. Seventeen verse numbers WH leave out (Matthew 17:21, Acts 8:37 ...) carry a "no text" line. No Comma Johanneum at 1 John 5:7. Cite as "(Westcott-Hort 1881)"; the SBLGNT and NA28 are not public domain, so don't quote them in its place |
| **Septuagint in English (Brenton), 53 books** | `christianity/Incoming/septuagint-brenton/` (one file per book, one verse per line) | Sir Lancelot C. L. Brenton, *The Septuagint Version of the Old Testament* (Bagster: English 1844, with the Greek 1851), "according to the Vatican text"; eBible.org `eng-Brenton` (the 1870 printing with eBible's documented corrections; source files dated 2026-10-07), imported by `scripts/import-ebible.py` 2026-10-26 | Public domain | Held; spot-checked at import (Hosea 6:6, Isaiah 53:12, Psalm 39:7, Daniel 7:13, Jeremiah 38:31); not compared with a scan | **Septuagint numbering, not English.** Psalm 39:7 here ("a body hast thou prepared me", quoted at Hebrews 10:5) is Psalm 40:6 in the KJV/JPS; Psalms 10-147 mostly run one lower; Jeremiah 25-51 are in Septuagint order (38:31 = English 31:31). Lettered verses (Joshua 9:2a-f) are Septuagint-only text. `[ ]` = Brenton's supplied (italic) words; footnotes not included. Esther and Daniel are the Greek forms with their additions. Ezra-Nehemiah (2 Esdras) and a separate Nehemiah both come from eBible and differ in places. Cite as "(Brenton)" with the Septuagint number, and give the English one |
| **Hebrew Bible in English (JPS 1917), 39 books** | `christianity/Incoming/jps-1917/` (one file per book, one verse per line) | *The Holy Scriptures According to the Masoretic Text: A New Translation* (Jewish Publication Society, 1917); eBible.org `engjps` (source files dated 2025-12-12), imported by `scripts/import-ebible.py` 2026-10-26 with JPS's printed verse numbers restored | Public domain | Held; spot-checked at import (Hosea 6:6, Jeremiah 7:22, Isaiah 7:14, Psalm 2:7, Psalm 40:7, Psalm 51:3, Malachi 3:19); not compared with a scan | **Hebrew numbering, as JPS prints it**; a line whose KJV number differs carries it: `**40:7** _(KJV 40:6)_`. Psalm superscriptions are verse 1; Malachi 3:19-24 = KJV 4:1-6. Books in Tanakh order (Chronicles last). Isaiah 7:14 reads "the young woman shall conceive". Cite as "(JPS 1917)"; the 1985 NJPS is in copyright and is a different translation |
| **Gospel of Thomas** | `christianity/Incoming/gospel-of-thomas-full-text.md` | Thomas O. Lambdin, *The Nag Hammadi Library in English* (Robinson, ed.), via gnosis.org | In copyright; reproduced widely. Short quotation only | Verified; the repo's most-quoted text | **Lambdin is not Meyer 2007.** Meyer prints his own translation ("children" vs. Lambdin's "sons," Thomas 3). Eight-plus files credited Lambdin while quoting Meyer — see `FIX-LIST.md` "the one systemic fix." Quote this file's wording and no other |
| **The Didache** | `christianity/Incoming/didache-full-text.md` | Cyril C. Richardson, *Early Christian Fathers* (1953) | In copyright; the Roberts-Donaldson 1886 (ANF 7) text is public domain and equivalent for citation | Verified | Chapter 14 uses *thusia* ("sacrifice") three times. "The Didache has no sacrifice" is false; the Eucharistic *prayers* (ch. 9-10) have no body/blood/death language is true |
| **Clementine Homilies** | `christianity/Incoming/clementine-homilies-full-text.md` | Ante-Nicene Fathers vol. 8 (1886), from the Greek: Books I-V Thomas Smith, VI-XII Peter Peterson, XIII-XX James Donaldson (corrected 2026-10-20; earlier credited to Peterson alone) | Public domain (CCEL) | Verified | The "many falsehoods added to scripture" passage is **Homilies 2.38**, not Recognitions 1.69. The "false pericopes" doctrine runs 3.42-50. "Lying pen of the scribes" is Jeremiah 8:8, not Clementine |
| **Clementine Recognitions** | `christianity/Incoming/clementine-recognitions-full-text.md` | Rev. Thomas Smith, ANF vol. 8 (1886), from Rufinus's Latin (Greek lost) | Public domain (CCEL) | Verified | The demon-thoughts quote is **Recognitions 4.18**, not the Epistle of Clement to James. "Purified not by the blood of beasts" is 1.39 |
| **1 Enoch** | `christianity/ethiopian-bible/unique-ethiopian-texts.md` (first section) | R. H. Charles, *Apocrypha and Pseudepigrapha of the OT* (1917), via CCEL | Public domain | Verified clean on first check (1:1, 1:3-9, 46:4-5, 48:2-5, 99:2) | **The file wraps lines mid-phrase**, so exact-phrase grep can miss real text. 1 Enoch 45:3 and 61:8 are separate verses; 102:11 is the sinners speaking, not Enoch's verdict. 56:8 is usable |
| **1 Enoch (Charles 1917, standalone)** | `christianity/Incoming/book-of-enoch-charles-1917-full-text.md` | R. H. Charles, *The Book of Enoch* (SPCK, 1917), Project Gutenberg #77935 | Public domain (US) | Held; not yet audited | A different translation from the 1913 text above: name which one you quote. One paragraph per line, so exact-phrase grep works. Charles's brackets and daggers are kept as printed; the key is in the Introduction |
| **1 Maccabees** | `christianity/Incoming/kjv-apocrypha/1-maccabees.md` | King James Version Apocrypha (1611), Project Gutenberg #124 | Public domain | Held; spot-checked (5 verses), not yet audited | One verse per line, same format as `kjv/`. Cite as "(KJV Apocrypha)". Hasmonean history: Simon made "governor and high priest for ever, until there should arise a faithful prophet" is 14:41 |
| **Jubilees** | same file, "Book of Jubilees" section | R. H. Charles (1913), via pseudepigrapha.com | Public domain | Verified (6:22, 6:32, 15:25, 23:13-29) | "Gradually realized on earth…" (cited as Jubilees 23) is Charles's editorial introduction, not the text |
| **1 and 2 Meqabyan** | same file, Meqabyan sections | Wikisource volunteer translation from Ge'ez; plus D. P. Curtin (2018) from Amharic for 1 Meqabyan | Open (Wikisource) | Held; not yet audited | Amateur translation. Quote with "Wikisource translation" named. 3 Meqabyan is **not** held (summary only) |
| **Shepherd of Hermas** | `christianity/ethiopian-bible/shepherd-of-hermas.md` | Roberts-Donaldson, ANF vol. 2 (1885), via New Advent | Public domain | Verified (Mandates) | — |
| **Epistula Apostolorum** | `christianity/ethiopian-bible/epistula-apostolorum.md` | M. R. James, *The Apocryphal New Testament* (1924) | Public domain in the US | Verified (16, 17, 26, 31, 33, 36) | **Read the whole chapter before using it on Paul.** The "root up the church" and "last of the last" fragments are verbatim, and the surrounding text is strongly *pro*-Paul ("a chosen vessel… preacher unto the Gentiles"). See `SOURCE-AUDIT.md` §7 |
| **Ethiopic Didascalia** | `christianity/ethiopian-bible/didascalia-raw.md` | J. M. Harden (SPCK, 1920), OCR from the Internet Archive scan | Public domain | Held; OCR | **The OCR drops the letter "t" systematically** ("wih us our good and holy broher Paul"). Exact-phrase grep returns zero on genuine quotations. Verify by reading, and quote from the scan if the wording matters |
| **Epiphanius, *Panarion*** | `christianity/Incoming/epiphanius-panarion-book-1-full-text.md`, `-book-2-full-text.md`, `-book-3-full-text.md` | Machine translation from the Greek of Holl (GCS 25, 1915; GCS 31, 1922) and Dindorf (vol. 3.1, 1861), checked by Craig Wescoe | Public domain (rights waived by Craig Wescoe) | Held; not yet audited | — |
| **Irenaeus, *Against Heresies*** | `christianity/Incoming/irenaeus-against-heresies-full-text.md` | Alexander Roberts (Books I-II) and W. H. Rambaut (III-V), ANF vol. 1 (1885), via CCEL | Public domain (CCEL) | Held; spot-checked (1.26.2, 3.1.1, 3.10.5, 3.11.7, 3.18.5), not yet audited | Translated from the ancient Latin version (the Greek survives only in fragments). ANF's paragraph numbers inside a chapter can differ from modern editions (Mark 16:19 is ANF 3.10.5, often cited 3.10.6). Coxe's bracketed notes are his, not the translators' |
| **Eusebius, *Church History*** | `christianity/Incoming/eusebius-church-history-full-text.md` | Arthur Cushman McGiffert, NPNF 2nd series vol. 1 (1890), via CCEL | Public domain (CCEL) | Held; spot-checked (2.23.4-7, 3.5.2, 3.24.6, 3.25.5, 3.27.1-6, 3.36.11, 3.39.15-16, 4.22.7, 5.10.3, 6.25.4), not yet audited | **McGiffert's section numbers differ from Loeb and other modern numbering in places**: Papias's woman "accused of many sins" is McGiffert 3.39.16 (often cited 3.39.17); Hegesippus and the Gospel according to the Hebrews is McGiffert 4.22.7 (often cited 4.22.8). Footnotes (`>` lines) are McGiffert's commentary, not Eusebius. *Martyrs of Palestine* follows Book VIII. Agrees with the 2.23 and 2.17 excerpts in the witnesses file. Hegesippus survives only here: at 2.23 he says James **was** admitted to the holy place; "never entered the Temple" reverses him |
| **Ignatius, the seven letters** | `christianity/Incoming/ignatius-epistles-full-text.md` | Alexander Roberts and James Donaldson, ANF vol. 1 (1885), via CCEL; Syriac version after Cureton | Public domain (CCEL) | Held; spot-checked (Magnesians 9, Smyrnaeans 3), not yet audited | **Shorter and longer Greek recensions are interleaved without labels**: in each chapter the shorter text (the one most scholars treat as authentic) comes first, the fourth-century longer text after. "Let us therefore no longer keep the Sabbath after the Jewish manner" is the *longer* Magnesians 9. Say which recension you quote. The Syriac abridgement (Polycarp, Ephesians, Romans) is at the end, labelled |
| **Epistle of Barnabas** | `christianity/Incoming/epistle-of-barnabas-full-text.md` | Alexander Roberts and James Donaldson, ANF vol. 1 (1885), via CCEL | Public domain (CCEL) | Held; spot-checked (15; all 21 chapter headings), not yet audited | Most scholars do not accept the attribution to the apostle Barnabas; cite as "the Epistle of Barnabas". Date range is wide (c. 96-135) |
| **Justin Martyr, *First Apology*** | `christianity/Incoming/justin-martyr-first-apology-full-text.md` | Marcus Dods and George Reith (ANCL 1867), ANF vol. 1 (1885), via CCEL | Public domain (CCEL) | Held; spot-checked (61, 67), not yet audited | The CCEL text does not say which of Dods or Reith translated it; cite "ANF 1" until checked against the title page. Chapter 61 has both the triadic baptismal name and the name of Jesus Christ; quote the whole chapter |
| **Justin Martyr, *Dialogue with Trypho*** | `christianity/Incoming/justin-martyr-dialogue-with-trypho-full-text.md` | Marcus Dods and George Reith (ANCL 1867), ANF vol. 1 (1885), via CCEL | Public domain (CCEL) | Held; spot-checked (47, 103), not yet audited | All 142 chapters. Same translator caveat as the *First Apology* |
| **Jerome, *Letters*** | `christianity/Incoming/jerome-letters-full-text.md` | W. H. Fremantle with G. Lewis and W. G. Martley, NPNF 2nd series vol. 6 (1893), via CCEL | Public domain (CCEL) | Held; spot-checked (all 150 headings; Letters 20 and 120 read), not yet audited | **About fifty letters are given only as a translators' summary**, not Jerome's text, among them Letter 20 (Hosanna) and Letter 120 (Hedibia). Check that a letter is translated before quoting it. Jerome's commentaries (Matthew, Isaiah) are **not** in NPNF and are not held |
| **Jerome, *Against the Pelagians*** | `christianity/Incoming/jerome-against-the-pelagians-full-text.md` | W. H. Fremantle with G. Lewis and W. G. Martley, NPNF 2nd series vol. 6 (1893), via CCEL | Public domain (CCEL) | Held; spot-checked (3.2), not yet audited | 3.2 holds both Gospel-according-to-the-Hebrews fragments (the baptism invitation; "seven times in a day") and Jerome's description of that gospel |
| **Jerome, *Lives of Illustrious Men*** | `christianity/Incoming/jerome-lives-of-illustrious-men-full-text.md` | Ernest Cushing Richardson, NPNF 2nd series vol. 3 (1892), via CCEL | Public domain (CCEL) | Held; spot-checked (2, 3, 16), not yet audited | Chapters have no titles; the list of writers at the top gives each one's subject. Footnotes are mostly manuscript variants. Gennadius's continuation is not included |
| **Council of Laodicea, canons** | `christianity/Incoming/council-of-laodicea-canons-full-text.md` | Henry R. Percival, NPNF 2nd series vol. 14 (1900), via CCEL | Public domain (CCEL) | Held; spot-checked (16, 29, 49; all 60 headings), not yet audited | **Only the paragraph under each canon heading is the canon.** The "Notes" after it (Ancient Epitome, Balsamon, Zonaras, Hefele, Percival) are later commentary. Square brackets inside a canon are Percival's |
| **Clement of Alexandria, *Stromata*** | `christianity/Incoming/clement-of-alexandria-stromata-full-text.md` | William Wilson, ANF vol. 2 (1885), via CCEL | Public domain (CCEL) | Held; spot-checked (2.9, 5.14), not yet audited | **Book III is printed in Latin, not English.** No Stählin paragraph numbers: 2.9.45 and 5.14.96 are found by book, chapter and phrase. The 2.9 saying is credited to "the Gospel to the Hebrews"; the 5.14 form names no source |
| **Origen, *Commentary on John*** | `christianity/Incoming/origen-commentary-on-john-full-text.md` | Allan Menzies, ANF vol. 9 (1896), via CCEL | Public domain (CCEL) | Held; spot-checked (Book II, Section 6), not yet audited | **Books I, II, VI, X and fragments of IV-V only**; Books XIII, XIX, XX, XXVIII and XXXII are not held. Menzies' section numbers are his own: the "my mother, the Holy Spirit" passage (usually cited 2.12) is his Book II, Section 6 |

## Tier 2 — Verified excerpts (quote only what is here, translator inline)

| Text | File | Translations | Rights | What is actually in the file |
|---|---|---|---|---|
| **Dead Sea Scrolls** (1QS, CD, 1QM, 1QHa, 4QMMT) | `christianity/dead-sea-scrolls/Incoming/dead-sea-scrolls-selected-texts.md` | Vermes (Penguin, 7th ed. 2011); Wise/Abegg/Cook (HarperOne, 2005); García Martínez (Brill/Eerdmans, 1996), attributed per quote | In copyright; short attributed excerpts (this file is the house model for copyrighted material) | Verified verbatim: 1QS 3:4-7, 3:17-19, 6:4-6, 8:1, 8:12-14; CD 1:10-11, 19:33-35; 1QM 1:1-3. **1QS 9:4-5 exists only as paraphrase** here; cite at reference level. **4Q473 is not in this repo** |
| **Gospel of Philip** | `gnosticism/Incoming/gospel-of-philip-full-text.md` | Wesley Isenberg in Meyer, *The Nag Hammadi Scriptures* (2007); cross-checked with Layton (1987) | In copyright; selected passages | Selected key passages, not the full text despite the filename. All 10 quotations in the gnosticism cliff notes verified against it |
| **Witnesses on flesh and sacrifice** (Hegesippus via Eusebius, Eusebius *HE* 2.17 and *DE* 3.5, Clement *Paed.* 2.1, Ancyra c. 14, Apostolic Canons 51/53, Philo *Prob.* 75 and *Contempl.* 73, Josephus *Ant.* 18.1.5 and *War* 2.8.5, Porphyry *Abst.* 4.11-12, Jerome *Jov.* 2.14, Schweitzer on Bahrdt) | `christianity/Incoming/witnesses-on-flesh-and-sacrifice-selected-texts.md` | NPNF 2.1, 2.6, 2.14; ANF 2; Ferrar (1920); Yonge (1854-55); Whiston (1737); Taylor (1823); Montgomery (1910), named per excerpt | Public domain (Ferrar: PD in the US) | Thirteen excerpts, each sliced from the downloaded page text between anchor phrases, not retyped (2026-10-10). Each carries **Our note** on what it does *not* say: Porphyry never states Essene vegetarianism; Jerome does, but credits Josephus, who doesn't |
| **Apocryphon of John** | `gnosticism/Incoming/apocryphon-of-john-full-text.md` | Marvin Meyer (2007); cross-checked with Wisse in Robinson | In copyright; extended excerpts of the Codex II long version | Key passages with commentary. Quote only the blockquoted text |

## Tier 3 — Reconstruction (say "reconstructed" every time)

| Text | File | Built from | Caveat |
|---|---|---|---|
| **Q (the sayings source)** | `christianity/Incoming/q-source-reconstruction.md` | KJV (1611) for the Matthew/Luke parallels; Lambdin for Thomas parallels; IQP numbering (Luke chapter:verse); passage list per Kloppenborg / *Critical Edition of Q*; Harnack (1908) | There is no manuscript. This file is a triangulation, and its strength is the agreement of Matthew, Luke and Thomas on a saying, not any one witness. Quote the gospel verse (KJV) and name it as such |

## Tier 4 — Disputed provenance (discuss, never cite as ancient)

| Text | File | Why |
|---|---|---|
| **Essene Gospel of Peace, Book 1** | `christianity/Incoming/essene-gospel-of-peace-book-1-full-text.md` | Edmond Bordeaux Szekely (1937). The manuscripts he claimed to translate have never been produced; the Vatican denies holding them. Scholarly consensus: a 20th-century composition. `extended-library/essene-gospel-of-peace.md` has the full provenance discussion. Quotations from the file are checkable (40 of 40 verified in the cliff notes) — but they prove what Szekely wrote, not what Jesus said |
| **Book of Jasher (*Sefer haYashar*)** | `christianity/Incoming/jasher-1840-full-text.md` | Anonymous 1840 English translation, J. H. Parry edition (1887) | A real text, but a medieval Hebrew retelling of Genesis to Judges (printed 1625), not the lost book cited in Joshua 10:13 and 2 Samuel 1:18. Discuss as a medieval work preserving older Jewish traditions; never cite it as the ancient Jasher. Public domain |

---

## Not held — cited in our research, absent from the repo

These are real sources we lean on without owning. Until a text is added, cite them at reference level and keep the words out of quotation marks. Where a row says excerpts are now held, only those excerpts may be quoted. The audit's Bucket B (~185 specific citations, ~73 vague) lives here.

| Source | Cited on | Public-domain edition that could be added | Notes |
|---|---|---|---|
| Josephus (*Antiquities*, *Jewish War*, *Life*) | 5 cards | Whiston translation (1737), PD, on CCEL / Gutenberg | Essenes, James's death (Ant. 20.9.1), John the Baptist. **Excerpts now held:** *Ant.* 18.1.5 and *War* 2.8.5, in the witnesses file (Tier 2) |
| Eusebius, *Demonstratio Evangelica* (beyond 3.5) | 3 files | Ferrar (1920), PD in the US | **Now held (3.5)** in the witnesses file. It says *the disciples of Jesus* "embraced... abstinence from wine and meat" within a longer sentence; "the twelve apostles embraced abstinence" is a paraphrase |
| Tertullian; Origen (beyond the held part of the *Commentary on John*) | 1-2 cards each | ANF volumes, PD. Irenaeus *Against Heresies*, Justin *First Apology* and *Dialogue*, and part of Origen's *Commentary on John* are now held (Tier 1, 2026-10-26) | Justin's "another God and Lord subject to the Maker of all things" is in *Dialogue* 56 (held; ANF footnote marker [2127] sits inside the phrase, so grep a fragment). The Origen and Tertullian subordinationism quotations are still in our secondary notes only; that part of the argument stands without the quotation marks |
| Philo (*Every Good Man Is Free*, *Hypothetica*) | 2 cards | Yonge (1854), PD | Essene sources. **Excerpts now held:** *Prob.* 75 (Essenes, "not sacrificing living animals") and *Contempl.* 73 (the Therapeutae's table, not the Essenes'), in the witnesses file |
| Pliny the Elder, *Natural History* 5.15 | 2 cards | Bostock & Riley (1855), PD | Essenes. Pliny says nothing about Essene diet |
| Porphyry, *De abstinentia* | 3 files | Thomas Taylor (1823), PD | **Corrected 2026-10-10: Porphyry never says the Essenes abstained from animal food.** He includes them in a book arguing for abstinence, following Josephus (4.11-13; excerpt held). The line "the Essenes, who are a sect of the Jews, abstain from all animal food" is not in Book 4. The only ancient text that says it outright is Jerome, *Against Jovinianus* 2.14, crediting Josephus, who doesn't say it |
| Testaments of the Twelve Patriarchs | 1 card | Charles (1913), PD | "Spirit of truth / spirit of deceit" (T. Judah 20); needed to keep the DSS vocabulary claim honest |
| Gospel of Mary | source hierarchy, tier 3 | Modern translations in copyright; short excerpts | Named in `CLAUDE.md` as a source; no file |
| Gospel of the Ebionites (fragments) | sacrifice card | No separate file. The fragments survive only in Epiphanius, *Panarion* 30, which is now held (Tier 1, Wescoe): quote them from there. Ehrman, *Lost Scriptures* is in copyright | Evidence of what the Ebionites believed, not of what Jesus said |
| 4Q473 (Two Ways fragment) | one research file | Scholarly editions in copyright | Heavily bracketed reconstruction; never quote as continuous prose |
| Standard lexica (BDAG, LSJ) for *aiōnios*, *kolasis*, *thuō* | hell and sacrifice cards | LSJ (1940) is PD; Perseus hosts it | No lexicon in the repo. Keep the Greek arguments short and footnote-level |

---

## Not sources (ours, not theirs)

- `christianity/*.md` research and analysis files, `*-cliff-notes*`, `00-overview.md` files
- `questions/` — the cards. They quote Tier 1/2 files; check the quotation there
- `jesus-site-reference/` — the published site text, in both languages
- `podcast-archive/` — auto-captions. Pointers to where a topic was discussed, never proof. Two of the first five fabricated citations entered the repo as podcast captions with quotation marks added
- `extended-library/essene-gospel-of-peace.md` — an essay about a Tier 4 text
- Anything marked DRAFT, WORKING, or `_private`

---

## The header that makes a file a source

Every Tier 1-4 file opens with the provenance block from `CONTRIBUTING.md`. `scripts/semantic-search.py` reads it and attaches it to every passage it returns, so a file with no header is flagged in every search result. Add a **Status** line, which the indexer also reads:

```markdown
**Status:** Verified full text — 2026-10-07 audit
**Status:** Verified excerpts — quote only what is here
**Status:** Reconstruction — no manuscript
**Status:** Disputed provenance — never cite as ancient
**Status:** Unverified — held, not yet checked
```

## Adding a text

1. **Rights first.** Public domain (published before 1929 in the US, or an open license like Wikisource), or short attributed excerpts of an in-copyright translation. Never a whole copyrighted book. `dead-sea-scrolls-selected-texts.md` is the model for excerpts.
2. **Name the edition.** Translator, title, publisher, year, and where the text was fetched from. "Which translation" is the one fact that cannot be reconstructed later.
3. **Put the header on it**, including `Contributed by:` with your name and the date.
4. **Spot-check it.** Open the scan or the published page and confirm three passages verbatim. Note anything that will defeat grep (OCR damage, line wrapping).
5. **Add the row here**, in the right tier, with the audit status "Held; not yet audited" until someone verifies more than the spot-check.
6. **Then** research files may quote it.

---

*Built 2026-10-07 from the source audit. Keep this page current: a text that isn't on it can't be quoted, and a text that's on it wrongly will be.*
