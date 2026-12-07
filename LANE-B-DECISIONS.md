# Lane B: decisions for Rex and Matt

On 2026-12-07 the fix backlog was split into two lanes.

- **Lane A: source corrections.** The repo already knew what was wrong and a held text settles it. Claude makes these and you approve by reading the diff. The first pass is done (see "What Lane A did" at the bottom).
- **Lane B: judgment calls.** How an argument is framed, which of two positions wins, whether to keep a section once its evidence is corrected. Those are below. Nothing here has been changed.

**How to use this file.** Each item has a recommendation. Write **yes** (do the recommendation), **no** (leave as is), or your own wording after it. "Yes to all of section 2" is fine. Claude then applies them in one pull request.

---

## 1. Bigger decisions

| # | Decision | Recommendation |
|---|---|---|
| B1 | **Gospel of Thomas translation.** The public repo holds Lambdin's translation in full, which is in copyright. A copy is now in the private library. Thomas is cited by 9 cards and 8 positions, so it can't just be removed. | Replace it with a public-domain translation (Mark Mattison's, if its public-domain status checks out), re-quote the cards from it, and do the open "reconcile every Thomas quotation" item once, against the new text. The alternative is a short excerpts file of only the Lambdin sayings the cards quote. |
| B2 | **Gospel of Philip and Apocryphon of John** (Isenberg and Meyer, 2007; in copyright). Copies are in the private library. No card cites them; six research files do. | Remove both from the public repo; the `gnosticism/` notes keep their short quotations. |
| B3 | **The Didache.** The held translation is Richardson (1953); the repo marks it in copyright. | Swap in Roberts-Donaldson (1886) or Kirsopp Lake (1912), both public domain, and update the card quotations to the new wording. |
| B4 | **Rewrite the public repo's git history** to remove the 12 books uploaded on 2026-12-07 (and B1-B3's texts if they go). Everyone re-clones afterwards. | Yes, after B1-B3 are done, so it happens once. |
| B5 | **Which reading does the thesis page take?** The participatory reading (divinity shared, Thomas, "the kingdom within") or the Jewish-Christian reading (exalted human Messiah, Torah-keeping, wary of Thomas)? Draft: `ideas/DRAFT-thesis-2026-12-07.md`. The current site thesis (`jesus-site-reference/source/docs/thesis.md`) takes the first and uses claims the cards have retired. | Hold both on the page, and label the participatory reading as our reading. |
| B6 | **Carry the site-page fixes upstream.** Lane A corrected 22 pages in `jesus-site-reference/`, but the live site jesusactuallysaid.com is built from `mr-pronoia/jesus-site/`. | Port the same diff to mr-pronoia. |
| B7 | **`CLAUDE.md` still says mr-pronoia is upstream and "active research happens in mr-pronoia."** Research now happens here. | Say this repo is the primary one. |

---

## 2. Public pages (`jesus-site-reference/source/docs/`, English and Spanish)

| # | Where | The call | Recommendation |
|---|---|---|---|
| B8 | `paul-vs-the-twelve.md`, "The Apostleship Question" (also `christianity/paul-false-prophet-deuteronomy-18-test.md`, "Apostolic Criteria") | The Acts 1:21-22 apostleship argument was retired in `CITATION-NOTES.md` but is still live. Removing it changes the section. | Replace the two paragraphs with the CITATION-NOTES line (Paul is not an eyewitness source for Jesus's teaching) and delete "He didn't meet the qualifications for apostleship that Peter established." |
| B9 | `after-the-resurrection.md` | The heading "Every Post-Resurrection Appearance" and "Not once" claim completeness; Mark 16:16, the Emmaus road and John 20:24-29 are missing. | Retitle to "Five post-resurrection passages," or add the three. |
| B10 | `the-two-ways.md`, `the-original-communion.md` | Draper "demonstrated textual dependence" on the Community Rule. The mainstream view, Draper's included, is a shared Jewish Two Ways tradition. | Say that, and soften "direct continuity" and "the transmission chain is historically documented" to match. |
| B11 | `3-questions.md` headline; `christianity/what-jesus-actually-said.md` and `-print.md` | "Jesus, his brother James, and all twelve apostles were documented vegetarians... No early source documents any of them eating it." Eusebius says "the disciples of Jesus," and Luke 24:42-43 and Acts 10:13 exist. | "Jesus's brother James and his disciples are recorded as abstaining from meat." Drop the "No early source" sentence. |
| B12 | `was-jesus-god.md` | The argument "**Children.** Plural." is built on Thomas 3 and credits Lambdin, who reads "sons." | Depends on B1. If Lambdin stays: quote him exactly and say "sons"; the plural point survives. |
| B13 | `the-rapture.md`, `index.md`, `3-questions.md`, `what-replaces-the-rapture.md`; `christianity/cliff-notes-quick-reference.md`, `2026-03-23-revelation-deep-dive.md`, both `what-jesus-actually-said` files | Remaining absolutes: "For 1,800 years, nobody taught the rapture," "no Christian had ever heard of it," the heading "1,800 Years of Christians Who Never Heard of It." Edwards (1744), Lacunza (1812) and Pseudo-Ephraem get cited against these. | Use the narrow form everywhere: no sustained doctrine, system or following before Darby. |
| B14 | `the-rapture.md`, `index.md`, `3-questions.md`; `christianity/2026-03-08-darby-...md`, `2026-03-09-combating-christian-zionism-strategy.md` | Scofield's biography (forgery, jail, abandoning his family) and Darby's horse injury are used as arguments. `CITATION-NOTES.md` rules these genetic arguments. The Darby and Revelation files also disagree on the record (jail time against "case dropped"). | Cut the biography from the argument; the transmission chain stands without it. |

---

## 3. Cards and positions

| # | Where | The call | Recommendation |
|---|---|---|---|
| B15 | Sacrifice card (fish answer), its site JSON, `POSITIONS.md` diet (A51) | The card says only the loaves are named when the feedings are recalled. True, but Mark 6:43 counts fish among the leftovers and the card doesn't say so. | Add: "Mark's own account does count fish among the leftovers ('and of the fishes', Mark 6:43, KJV); the loaves-only point rests on the recollections (Mark 8:19-20; Matthew 16:9-10)." |
| B16 | Torah card, sacrifice card, Torah JSON (A24) | The leper's offering is called "not a sin offering" and "not atonement for sin." Leviticus 14:19 (KJV) has a sin offering and "an atonement... from his uncleanness." | "Atonement for ritual uncleanness, not for moral sin." The heading needs your rewording. |
| B17 | Trinity card, resurrection card, `christianity/trinity-fourth-century-construction.md`, two site pages (A16, A35) | Matthew 28:18 and 28:20 are quoted as Jesus's own words, while 28:19, the sentence between them, is called Matthew's composition. | Keep them with a note: "even Matthew's post-Easter speech still says *given*." |
| B18 | Paul card JSON finding, `POSITIONS.md` paul (A48) | The Jewish-Christian communities "named him an opponent." Both held texts leave him unnamed ("the man who is my enemy," "that enemy"). | "Cast him as an opponent." |
| B19 | `TOPIC-INDEX.md` sacrifice hook (A42) | "I have no desire for sacrifice" is in no held text. | "I have come to do away with the sacrifices" (Panarion 30,16,5a, Wescoe), and call the row "the Ebionites' gospel," not "Hebrew Matthew." |
| B20 | `CITATION-NOTES.md`, blood-atonement card, method card (A18) | Mark 10:45 has "no redaction escape hatch." There is a redaction-critical case (Luke 22:27; Bultmann) and defenders. | "No earlier source to appeal to." |
| B21 | Nazarene-origins card, "Held more lightly" (A3) | The card offers the Nasaraeans (Panarion 18) as a possible pre-Christian Nazarene sect. Epiphanius, the only source, denies they are the same group (29,6,1). | Add one sentence saying so. |
| B22 | Household residue | The household inference was removed from the sacrifice card on 2026-12-07. It survives in: the card's Go Deeper line ("James as the control sample for Jesus's own practice"), the Paul card's Go Deeper title ("why James is evidence about Jesus's own household"), and `POSITIONS.md` diet ("the people who ate with him every day"). | Reword the two titles; keep the POSITIONS line (it lists who ate no flesh, which is the surviving argument). |
| B23 | `questions/nazarene-sect-sacrifice-and-diet.md` | Its TIER B labels date from before Eusebius and the Panarion were held, and it says "five fabricated citations"; one of the five turned out to be a real sentence about the wrong group (A7). | Re-grade the tiers; say "four fabricated and one misapplied." |
| B24 | `VERIFIED-SOURCES.md` Panarion row (A12) | Still "Held; not yet audited." | "Audited 2026-10-20 against Holl's Greek for Sects 18, 19, 29, 30," with the warning that 18 and 29 are different groups. |
| B25 | `CITATION-NOTES.md` (A15) | No warning yet against quoting Snyder's *Nazarene Acts*, which alters Recognitions 1.39, 1.69, 10.71 and 10.72. It names an author's work, so a person should word it. | Add it. |
| B26 | Sacrifice card and JSON | Peshitta Luke 21:34 is called "a line absent from the Greek." The Greek is there (κραιπάλῃ); the Syriac is a rendering. | "The Syriac renders it as eating flesh." |

---

## 4. Essays where correcting the fact undercuts the argument

Lane A corrected the quotation or attribution in each of these. What is left is whether the section still stands.

| # | File | The call | Recommendation |
|---|---|---|---|
| B27 | `christianity/nazarene-sect-predated-jesus.md`, "1. Epiphanius Says So" | The proof quote describes a community after 70 CE, and the held text says the sect began after the move to Pella. Correcting it removes the section's point. | Replace with: the only sect he places before Christ is the Nasaraeans (29,6,1), and he denies they are the Nazoraeans. Reword the opening thesis to match. |
| B28 | `christianity/old-testament-through-jesus-lens.md` (A17, A49, A4, A13) | It opens by saying Jesus "openly overrode" and "directly superseded" the Law and that Mark 7:19 "nullifies the entire kosher system." The Torah card, which links here, says he "never abolished it... he ranked it." It also quotes Isaiah 56:7 cut short, and places a Nasaraean sentence under "Jesus's own family and earliest followers." | Bring the opening into line with the card; quote Isaiah 56:7 whole. |
| B29 | `christianity/hebrew-gospel-of-matthew.md` (A20) | The file treats Greek Matthew as an edited translation of a Hebrew original that "removed" anti-sacrifice teaching. The sayings are from the Ebionites' gospel, and Markan priority is the counter-case. | Relabel the Panarion 30 sayings as Ebionite-gospel evidence throughout and state Markan priority. Also soften "No church father disputes it." |
| B30 | `christianity/paul-false-prophet-deuteronomy-18-test.md` | It runs Deuteronomy 18 as a verdict on Paul. The Paul card declines that argument. | Reframe as "the test his opponents applied," or add a note at the top that the card is the library's position. |
| B31 | `christianity/good-shepherd-thuo-reversal.md` | The title, "The Greek Word That Changes Everything," and the reversal table still carry the strong claim; θύω also means plain "kill" (Luke 15:23, Acts 10:13). Its "Nazarene Connection" section now correctly quotes a sect that "did not know Christ." | Retitle as a possible reading; cut or retitle that section. |
| B32 | `christianity/moses-scroll-deuteronomy-without-sacrifice.md` | (a) The reading-time argument rests on "from the morning until midday," which is Nehemiah 8:3, not 2 Kings 22-23. (b) "If the Moses Scroll is the text Jeremiah later hid..." but 2 Maccabees doesn't list the Law among the hidden items. (c) "A growing body of scholarship argues it is authentic," with no mention of Richelle, Hendel or Rollston. | (a) Delete the bullet. (b) Cut the sentence. (c) Name the published rejections. |
| B33 | `christianity/ethiopian-bible/00-overview.md`, section 4 | "Translated directly from Hebrew and Aramaic sources." Knibb, cited for it, showed a Greek intermediary (now stated in the file). | Rewrite the section around a Greek base text. |
| B34 | `christianity/cliff-notes-quick-reference.md`, `christianity/ethiopian-bible/cliff-notes-quick-reference.md` | The Epistula Apostolorum is presented as anti-Paul. The same chapters call Paul "a chosen vessel and a wall that shall not be overthrown." | Cut it from the anti-Paul list, or quote the pro-Paul line beside it. |
| B35 | `christianity/fasting-removed-from-bible.md` | "The patristic evidence is unanimous"; "the omission appears only in two Alexandrian codices"; "Christianity is the only major world religion in which fasting has been deemphasized." The Epiphanius row no longer fits its table. | Limit the last to modern Western Protestant practice; drop the Epiphanius row; the first two wait for Metzger (section 5). |
| B36 | `christianity/dead-sea-scrolls/00-overview.md`, `cliff-notes-quick-reference.md` | "Some of it is still being suppressed"; "it became clear why access had been restricted"; "You suppress what is too close for comfort." Motive stated as fact. | Delete the first; end the second at "broke the monopoly." |
| B37 | `christianity/2026-03-09-did-jesus-teach-apocalypse.md`; `2026-03-23-revelation-deep-dive.md`; `2026-03-09-combating-christian-zionism-strategy.md` | "No other major mystical tradition teaches it" (our Darby file names three that do). "For 1,800 years Christians understood Beast = Rome" against the file's own history section. "Name one person... You can't. This is irrefutable." | Limit the first to the rapture element; "its first readers understood this" for the second; "Name one church, creed or movement..." and drop "irrefutable" for the third. |
| B38 | Smaller wording calls | `blood-magic-origins-saturn-sacrifice.md`: Jeremiah 7:22 "God says he never commanded it" (the relative reading isn't addressed). `clementine-literature-nazarene-writings.md`: hostile fathers "inadvertently authenticated" the texts. "Proving widespread vegetarianism" from Ancyra canon 14 in two files. `james-the-just...md`: whether Matthew 1:25 stays in its list. `christianity/the-nazarenes.md` (Craig's compilation): a gloss inside a Panarion quote. | "Attest were in use among the Ebionites"; "suggests" for "proves"; ask Craig about the gloss. |

**Three Lane A edits to look at in the diff**, because the list gave no exact wording and the helper chose it: the Clementine dating line (A44), the Matthew 1:25 *heos* sentence, and the Psalms dating row in `prophetic-tradition-against-sacrifice.md`.

---

## 5. Blocked: needs a source we don't hold

| Needs | For |
|---|---|
| Metzger, *Textual Commentary* | Matthew 17:21 and Mark 9:29 (A22, the fasting file); Luke 24:42's honeycomb; the Lord's Prayer doxology |
| Jerome, *Against Jovinianus* 1.18 | "Jesus joined the end with the beginning," now cited there in three files but unchecked (only 2.14 is held) |
| Newton, *Two Notable Corruptions* (1754) | The 1 Timothy 3:16 quotation in two files |
| The 1909 Scofield note on Genesis 12:3 | "Support modern Israel" in quotation marks (A30) |
| Nichols or Dershowitz on the Shapira strips | "Sixteen strips" against "fifteen parchments" against "thirteen" |
| Davies and Allison, Luz or Meier on Matthew | A16, A21 |
| Friedman on the Priestly source | A26 |
| NA28 on John 9:38 | A34 |
| A critical Didache (the "God of David" variant) | A36 |
| Jerome, *Commentary on Matthew*; Edwards (2009) | A47 |
| A scroll edition for 4Q174, 1QS 5:21 and 6:18 | A25 |
| Tertullian (ANF 3-4) | Quotations in the Trinity file and site page; Next Up 20 |
| Storm, McKenzie, Ring, Lorimer; the Musgrave study | The near-death-experience file's quotations and statistics |
| Canfield's Scofield biography; Pew | The Darby file's "rank perjury" and "By the Numbers" |

---

## What Lane A did (2026-12-07)

- About 90 files corrected: fabricated and misattributed quotations replaced with the held wording or removed, the six "famous fakes" cut, wrong verses and names fixed, the Panarion citations (A1-A11) brought into line with Craig Wescoe's text, counts recounted, dead links repointed, and the two live contradictions on the cards (Porphyry; the James-household line) fixed.
- `python site/build.py` passes and `python scripts/claims.py check` reports 0 problems after the changes.
- Items done are ticked in `FIX-LIST.md` and marked in `AUDIT-LIST.md`. Things the helpers noticed but did not fix are in `audits/2026-12-07-lane-a-pass.md` as audit candidates.
