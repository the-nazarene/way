# Positions: where the library stands, topic by topic

The search bar's written answers read this file. Every question is routed to its topic here (by meaning, and by the ways people ask it), and the answer model gets the topic's position, the strongest case against, what the library stops short of, and the held texts behind it. That is how a question with no card, or one worded in ways the files never use ("did Jesus eat fish?"), still gets the library's view rather than the mainstream one.

**Status.** `card <slug>`: stated from a checked card; change the card first, then this. `draft`: drafted from our research, used live, waiting for Matt and Rex to approve (change to `approved`) or strike. `held back`: checked but not used until approved.

**Rules.** A position opens with the claim itself (No. / Yes. / Probably not.), not with the library concludes: the answer is already labelled as the library's. It says it at exactly the strength its card or research argues: no stronger, no weaker. `strength` says how hard: `strong` (the evidence carries it), `leans` (the evidence points one way, no proof), `open` (the library's best reading of a thin record); answers show it as a label, so the caveat lives there and in limit, not in every sentence. A fourth value, `commitment`, is for the foundation only: what the library holds and practises and does not claim the sources prove. `level` says where the topic sits in the thesis (`thesis/THESIS.md`): `foundation`, `cornerstone 1` to `cornerstone 7`, `finding` or `open`; `thesis` names the page behind it on the thesis page (`site/src/thesis.html`), and is left out when there is none. The thesis is the source: a level here follows it, never the other way round. `against` is the other side at its best; `answer` takes it apart, conceding what is true and saying why the position still stands. No quotation marks in position, against, answer or limit. Evidence lines are held primary texts with a phrase copied word for word. `python scripts/build-positions.py` checks all of it and writes `site/search/src/positions.js`; the site build fails if that file is out of date. The search Worker must then be deployed for a change to reach answers.

Format: see any entry below. Fields: status, strength, level, thesis, asks (the ways people ask, comma-separated), position, against, answer, limit, evidence (`path | exact phrase | what it shows`), research (`path → heading`). Optional: talks (`path | what it is`, or `path | what it is | brief`): the talks that are about the topic's question, shown first beside an answer; a `brief` gives the answer model our notes on that talk (its argument and its claims checked against the held texts) as a lead, never as a source. leads (`path | exact phrase | what it shows`): a held text a talk pointed to, checked word for word, given to the model beside the evidence but not yet part of the position.

## golden-rule · Does the Golden Rule cover animals? Is it wrong to kill animals for food?
- status: draft
- strength: commitment
- level: foundation
- thesis: golden-rule
- asks: does the Golden Rule apply to animals, is it wrong to kill animals, is it wrong to eat meat, is eating meat a sin, can I follow Jesus and eat meat, should Christians eat meat, do I have to be vegetarian to follow Jesus, do I have to be vegan, Christian vegetarianism, is hunting wrong, is fishing wrong, does God care about animals, do animals matter to God, what is the foundation of the Way, what is the root, the apostolic decree, Acts 15, things strangled and blood, the Golden Rule in the decree
- position: Yes, in the Way. The library holds as a commitment that love of God, love of neighbour and the Golden Rule in both its forms reach every living creature: an animal does not want to be killed, so killing it to eat it breaks the rule. No text the library holds applies the Golden Rule itself to animals; the library takes that step and says so. The sources carry it part of the way: Irenaeus, quoting the apostles' decree about 180, has the Golden Rule inside it beside abstaining from blood, Peter in the Clementine Homilies sets not tasting dead flesh beside it, and the mercy Jesus tells his hearers to copy is a mercy over all God's works. You can study the Way while you still eat animals; nobody is turned away for where they start.
- against: Every source that states the Golden Rule states it about people. Genesis 9:3 gives every moving thing as food. The risen Jesus eats fish in Luke 24 and the feedings multiply fish. Luke 10:8 says to eat what is set before you. In Acts 10 a voice tells Peter to kill and eat. Paul in Romans 14 calls the one who eats only herbs weak. The Homilies themselves say the commandments cannot be given to irrational animals, and the reason reported for Ebionite abstention is purity, not mercy.
- answer: All of that is conceded as it stands; none of it is denied or shaded. The commitment is not a claim that a text says it. It is the rule followed in its own direction: the rule asks what the other would not want done to it, the Father's mercy that Jesus tells his hearers to copy is over all his works, not a sparrow is forgotten before God, the first food given in Genesis is the green herb for man and beast alike, and the peace Isaiah sees has no hurting or destroying in it. Genesis 9 is a concession after the flood, with the fear and dread of man laid on the animals in the same breath. The fish is one narrated meal by a risen Jesus proving he is no spirit. Peter refuses the voice in Acts 10 and reads the vision as being about people. Luke 10:8 has no full answer yet, and the library says so.
- limit: This is a commitment, not a finding, and the library never calls it proven. No held text applies the Golden Rule itself to animals. The decree and the rule stand together in Irenaeus and the Homilies, which are different documents, later than Acts, and the Greek text of Acts the library holds has no Golden Rule clause. What Jesus himself ate is not recorded (see diet).
- evidence:
  - christianity/Incoming/didache-full-text.md | you must not do to them | the rule in its refraining form, in the oldest church manual
  - christianity/Incoming/kjv/40-matthew.md | whatsoever ye would that men should do to you | the rule in Jesus's words
  - christianity/Incoming/kjv/44-acts.md | things strangled | the apostles' decree
  - christianity/Incoming/irenaeus-against-heresies-full-text.md | they wish not to be done to themselves, let them not do to others | the decree with the Golden Rule inside it, about 180
  - christianity/Incoming/clementine-homilies-full-text.md | not to taste dead flesh | Peter sets abstaining from flesh beside the rule
  - christianity/Incoming/clementine-homilies-full-text.md | do not murder another man | the rule applied, in the same passage
  - christianity/Incoming/kjv/42-luke.md | Be ye therefore merciful | the mercy he tells them to copy
  - christianity/Incoming/kjv/19-psalms.md | his tender mercies are over all his works | how far that mercy reaches
  - christianity/Incoming/kjv/42-luke.md | not one of them is forgotten before God | the sparrows
  - christianity/Incoming/kjv/01-genesis.md | to every beast of the earth | the first food given, to man and beast
  - christianity/Incoming/kjv/23-isaiah.md | They shall not hurt nor destroy | the peace Isaiah sees
  - christianity/Incoming/kjv/42-luke.md | eat such things as are set before you | the text with no full answer yet
- research:
  - thesis/THESIS.md → Level 1 · The foundation
  - thesis/THESIS.md → How we argue

## atonement · Does God need blood to forgive?
- status: card blood-atonement-and-salvation
- strength: strong
- level: cornerstone 6
- thesis: forgiveness
- asks: why did Jesus have to die, did Jesus die for my sins, blood atonement, penal substitution, substitutionary atonement, is the cross a payment, washed in the blood, without shedding of blood there is no forgiveness, how are sins forgiven, did God require a sacrifice, what does the cross mean, ransom for many, Jesus paid it all, how am I saved, what saves
- position: No. God does not need blood to forgive, and Jesus never taught that he did: every time he is asked directly how to be saved or forgiven, he answers with repentance, mercy, keeping the commandments and forgiving others, never with his own death. Penal substitution is a Levitical framework laid over a Roman execution, argued by Paul, formalized by later theologians and read back into the gospels by editors whose hand is visible, while the prophets had already said God desires mercy, not sacrifice, and the earliest communion prayers (Didache 9-10) carry no blood theology.
- against: Mark 10:45 has Jesus give his life as a ransom for many, Matthew 26:28 has his blood shed for the remission of sins, and Hebrews 9:22 says without shedding of blood there is no remission.
- answer: Mark 10:45 is early and the library keeps it, but a ransom frees captives; it does not say God needs blood before he can forgive. In Matthew 26:28 the words for the remission of sins are Matthew's addition to Mark's cup saying, an edit moving toward his own theology. Hebrews is a sermon on the Levitical system, not the teaching of Jesus, and when Jesus is asked how to be forgiven he answers with forgiving others, never with his death.
- limit: The library does not minimize the cross or dismiss Mark 10:45, which it concedes is early ransom language; it argues only that ransom is not God demanding blood before he can forgive, and asks who put the price tag on the cross.
- evidence:
  - christianity/Incoming/kjv/40-matthew.md | if thou wilt enter into life, keep the commandments | Jesus's answer to how to be saved
  - christianity/Incoming/kjv/40-matthew.md | For if ye forgive men their trespasses | forgiveness is reciprocal, not purchased
  - christianity/Incoming/kjv/40-matthew.md | I will have mercy, and not sacrifice | Jesus quotes Hosea against sacrifice
  - christianity/Incoming/kjv/28-hosea.md | the knowledge of God more than burnt offerings | the prophetic source he quotes
  - christianity/Incoming/didache-full-text.md | holy vine of David | earliest communion prayer, no blood
- research:
  - questions/blood-atonement-and-salvation.md → 1. Asked point-blank how to be saved, Jesus names behavior
  - questions/blood-atonement-and-salvation.md → 4. "For the forgiveness of sins" is Matthew's addition, not Jesus's words
  - questions/blood-atonement-and-salvation.md → "Mark 10:45 — 'the Son of Man came to give his life as a ransom for many.' That's in Mark, not Matthew."

## paul · Is Paul a reliable source for what Jesus taught?
- status: card pauls-legitimacy
- strength: strong
- level: cornerstone 4
- thesis: paul
- asks: did Paul know Jesus, did Paul ever meet Jesus, Paul vs James, Paul vs Peter, was Paul a false apostle, was Paul a real apostle, does Paul contradict Jesus, Paul's gospel by revelation, Damascus road, faith alone, works of the law, why trust Paul, who wrote most of the New Testament, Paul hijacked Christianity, Pauline Christianity, Galatians 1
- position: No, not for what Jesus taught. Paul never met the living Jesus, grounded his gospel in private revelation rather than in what the men who walked with Jesus handed on, and almost never quotes Jesus; he reversed in writing a ruling James gave with him in the room, and the Jewish-Christian communities descended from the Jerusalem church named him an opponent. He is a primary source for Paul's theology, not for Jesus's teaching.
- against: Galatians 1:18-19 and 2:9 have Paul spending fifteen days with Peter, meeting James, and receiving the right hand of fellowship, and 2 Peter 3:15-16 calls him our beloved brother Paul.
- answer: Fifteen days with Peter adjusts the biography, not the source: Paul himself says his gospel came by revelation and that the pillars added nothing to it. The right hand of fellowship accepted a mission to the Gentiles, not a theology, and Paul later reversed James's ruling in writing. 2 Peter's authorship is contested, and even it concedes Paul is hard to understand and easy to twist.
- limit: The claim is structural, not about his character; nothing here requires Paul to be a fraud or a liar, only that his gospel has a different source and content from Jesus's teaching.
- evidence:
  - christianity/Incoming/kjv/48-galatians.md | neither was I taught it | Paul's own claim to revelation, not transmission
  - christianity/Incoming/kjv/48-galatians.md | in conference added nothing to me | the pillars added nothing to his gospel
  - christianity/Incoming/kjv/44-acts.md | abstain from pollutions of idols | James's ruling
  - christianity/Incoming/kjv/46-1-corinthians.md | Whatsoever is sold in the shambles | Paul reverses the ruling
  - christianity/Incoming/kjv/59-james.md | not by faith only | James answers the faith question the other way
  - christianity/Incoming/clementine-homilies-full-text.md | man who is my enemy | Jewish-Christian memory of Paul as opponent
- research:
  - questions/pauls-legitimacy.md → 1. Paul locates his gospel's authority in revelation, not in transmission from the eyewitnesses
  - questions/pauls-legitimacy.md → 3. James ruled, and Paul reversed it in writing
  - questions/pauls-legitimacy.md → "Galatians 1:18-19 destroys your whole premise. He spent fifteen days with Peter and met James."

## trinity · Did Jesus claim to be God?
- status: card trinity-deity-of-jesus
- strength: strong
- level: finding
- thesis: father
- asks: is Jesus God, did Jesus say he was God, did Jesus claim to be God, divinity of Christ, deity of Christ, was Jesus divine, the Trinity, is the Trinity in the Bible, Son of God, I and the Father are one, my Lord and my God, before Abraham was I am, the Father is greater than I, three in one, homoousios, Nicaea, God incarnate, is Jesus equal to God
- position: No, not in the Nicene sense. Nothing Jesus says asserts what Nicaea asserts, one identical substance and co-equality with the Father: in his own words the traffic runs one way (the Father is greater, the Father is the only true God, authority is given to the Son, the Son does not know the day). The doctrine that resolves those texts was built in the fourth and fifth centuries (325, 381, 451), and what Jesus taught was participatory divinity, the unity with the Father he prays his followers will share.
- against: John 20:28 (My Lord and my God), John 8:58 (Before Abraham was, I am), Mark 14:62 at his trial, and Matthew 28:19 with its triadic baptism formula.
- answer: Each of those texts claims exalted status; none claims one substance with the Father. John 20:28 sits three verses from John's statement that he wrote to produce belief, and in the same chapter the risen Jesus calls the Father my God and your God. Mark 14:62 claims enthronement at the right hand, beside God, not identity with him. Matthew 28:19 and the Didache show three names were early; co-equal substance was defined in 325 and 381.
- limit: The library does not deny that the New Testament distinguishes Father from Son, does not deny Jesus's exalted status or that triadic language is early, and concedes Mark 14:62 is likely the earlier reading; the claim is only that co-equal substance is not in Jesus's words.
- evidence:
  - christianity/Incoming/kjv/43-john.md | my Father is greater than I | Jesus subordinates himself
  - christianity/Incoming/kjv/43-john.md | thee the only true God | only true God goes to the Father
  - christianity/Incoming/kjv/41-mark.md | neither the Son, but the Father | the Son does not know the day
  - christianity/Incoming/kjv/43-john.md | I said, Ye are gods | accused of divinity, he universalizes it
  - christianity/Incoming/kjv/43-john.md | to my God, and your God | the risen Jesus calls the Father my God
- research:
  - questions/trinity-deity-of-jesus.md → 1. The subordination runs one direction and is never reversed
  - questions/trinity-deity-of-jesus.md → 5. The timeline: triadic language is early, co-equal substance is not
  - questions/trinity-deity-of-jesus.md → "Thomas says 'My Lord and my God' and Jesus accepts it. John 20:28 ends the argument."

## rapture · Is the rapture biblical?
- status: card rapture-end-times
- strength: strong
- level: finding
- asks: is the rapture real, is the rapture in the Bible, when is the rapture, left behind, pre-tribulation rapture, end times, last days, second coming, one will be taken and one left, caught up in the air, tribulation, Darby, dispensationalism, Scofield, will Christians be taken up, is the world ending
- position: No. The pre-tribulation rapture, the seven-year tribulation and the two-phase second coming are one system assembled by John Nelson Darby in the late 1820s and 1830s, spread by the Scofield Reference Bible (1909) and Left Behind. Jesus taught a kingdom already present and growing, and where he describes a sorting the direction is reversed: the wicked are taken away and the righteous remain to inherit the earth.
- against: Matthew 24:40 (the one shall be taken, and the other left) and 1 Thessalonians 4:17 (caught up to meet the Lord in the air).
- answer: Read Matthew 24:40 with the verse before it: Jesus has just said the flood came and took them all away, so the taken are the judged and the one left is spared, as in the parable where the tares are gathered first. 1 Thessalonians 4:17 is Paul, not Jesus, and it describes meeting the Lord at his coming, one event, not a secret removal years before it.
- limit: The library does not deny a future coming or judgment (the kingdom is present and coming), and treats 1 Thessalonians 4 as Paul rather than Jesus; the target is the Darby system, not every end-times belief.
- evidence:
  - christianity/Incoming/kjv/40-matthew.md | the flood came, and took them all away | in Jesus's analogy the taken are the judged
  - christianity/Incoming/kjv/40-matthew.md | Gather ye together first the tares | the weeds are removed first
  - christianity/Incoming/kjv/42-luke.md | cometh not with observation | the kingdom does not come by signs
  - christianity/Incoming/gospel-of-thomas-full-text.md | spread out upon the earth | the kingdom already here
  - christianity/Incoming/didache-full-text.md | Then mankind will come to the fiery trial | earliest manual puts the church through the trial
- research:
  - questions/rapture-end-times.md → 1. Jesus's own analogy makes "taken" the bad outcome
  - questions/rapture-end-times.md → 5. The paper trail is a bibliography, not a conspiracy theory

## hell · Did Jesus teach eternal conscious torment?
- status: card hell-afterlife
- strength: strong
- level: finding
- asks: is hell real, is hell eternal, eternal hell, eternal torment, what happens when you die, will I go to hell, did Jesus talk about hell, Gehenna, lake of fire, annihilation, conditional immortality, universalism, will everyone be saved, eternal punishment, the rich man and Lazarus, afterlife, weeping and gnashing of teeth
- position: No. Jesus warned of judgment constantly, but judgment by deeds, in a place named after a real valley outside Jerusalem, ending in destruction rather than endless conscious torture; eternal conscious torment owes more to Greco-Roman Tartarus and medieval theology than to the red text. Its reading is conditional immortality (the wicked are destroyed), with universal restoration respected as a secondary possibility.
- against: Matthew 25:46 (everlasting punishment, the same word as everlasting life) and the rich man and Lazarus in Luke 16:19-31.
- answer: However long the punishment of Matthew 25:46 lasts, the people in that scene are sorted by whether they fed the hungry and visited the prisoner, a judgment by deeds; and Jesus's own verb elsewhere is destroy, soul and body. The rich man and Lazarus is a parable, and reading its stage furniture as a map of the afterlife is the same move that builds a rapture out of Matthew 24.
- limit: The library does not soften judgment or deny it is real, and does not require universalism; it claims only that endless conscious torment is not what Jesus threatened.
- evidence:
  - christianity/Incoming/kjv/40-matthew.md | destroy both soul and body in hell | Jesus's verb is destroy
  - christianity/Incoming/kjv/40-matthew.md | unto one of the least of these my brethren | judgment by deeds, no belief test
  - christianity/Incoming/kjv/12-2-kings.md | defiled Topheth, which is in the valley | Gehenna is a real valley
  - christianity/Incoming/didache-full-text.md | two ways, one of life | the alternative to life is death
- research:
  - questions/hell-afterlife.md → 3. Jesus's own verb is *destroy*, not *torture*
  - questions/hell-afterlife.md → 2. "Hell" is a place on a map, and the Hebrew scriptures give its address
  - questions/hell-afterlife.md → "Matthew 25:46 says 'eternal punishment' — the same word as 'eternal life.' You can't have one without the other."

## origins · Where did Jesus's movement come from?
- status: card essene-nazarene-origins
- strength: strong
- level: cornerstone 3
- thesis: james
- asks: was Jesus an Essene, Jesus and the Essenes, Dead Sea Scrolls and Jesus, Qumran, who were the Nazarenes, Jesus the Nazarene, Ebionites, Jewish Christians, James the Just, James brother of Jesus, flight to Pella, children of light, did Jesus start a new religion, was John the Baptist an Essene, the first church in Jerusalem, Way of the Nazarene
- position: Jesus emerged from the Essene-Nazarene reform stream of Second Temple Judaism, not out of nowhere: the Dead Sea Scrolls share his movement's distinctive vocabulary, proof texts, immersion, communal life, twelve-and-three structure and break with the Temple establishment. After him, leadership passed to his brother James and cousin Simeon, the community moved to Pella and survived as the Nazarenes and Ebionites until the church declared Jesus's own sect heretical.
- against: Mark 2:16 has Jesus eating with publicans and sinners, unlike rigid Essene separatists, and the Temple Scroll and 4QMMT prescribe sacrifice.
- answer: The facts are granted: Jesus ate with sinners and kept no Qumran rule. The claim is stream, not membership, and reform movements criticize their parent tradition most sharply. Qumran's sacrifice texts show a boycott of an illegitimate priesthood, not an abolition; what the scrolls show is a Torah-keeping movement that lived without an altar and put forgiveness in inner change. The claim that God never commanded sacrifice comes from the prophets, not the scrolls.
- limit: The claim is stream, not membership: Jesus need not have kept Qumran's rules, Qumran was a sacrifice boycott rather than an abolition, and a pre-Christian Nazarene sect (Panarion 18) is a possibility the library does not lean on.
- evidence:
  - christianity/dead-sea-scrolls/Incoming/dead-sea-scrolls-selected-texts.md | spirits of truth and injustice | Qumran's Two Spirits vocabulary
  - christianity/Incoming/kjv/43-john.md | the Spirit of truth | same vocabulary in John
  - christianity/dead-sea-scrolls/Incoming/dead-sea-scrolls-selected-texts.md | reckoned to you as righteousness | 4QMMT's closing position
  - christianity/Incoming/kjv/44-acts.md | sect of the Nazarenes | the movement's name
  - christianity/Incoming/eusebius-church-history-full-text.md | dwell in a certain town of Perea called Pella | the flight to Pella
  - christianity/Incoming/gospel-of-thomas-full-text.md | you are to go to James the righteous | James named successor
- research:
  - questions/essene-nazarene-origins.md → 1. Sectarian vocabulary that isn't in the Hebrew Bible, and isn't Pharisaic or Sadducean
  - questions/essene-nazarene-origins.md → 5. The line of succession runs through Jesus's own family, and it has a forwarding address
  - questions/essene-nazarene-origins.md → "Jesus can't have been an Essene — he ate with sinners, healed on the Sabbath, and drank wine. The Essenes were rigid separatists."

## kingdom · Where is the kingdom, and what is the oldest Christian teaching?
- status: card two-ways-kingdom-within
- strength: strong
- level: cornerstone 7
- thesis: two-ways
- asks: where is the kingdom of God, what is the kingdom of heaven, the kingdom is within you, is heaven a place, the two ways, way of life and way of death, oldest Christian teaching, what did the first Christians believe, Didache, how do I enter the kingdom, how do I get to heaven, narrow gate, entos hymon, kingdom among you, is salvation by works
- position: The oldest recoverable teaching of the Jesus movement is not a creed but the Two Ways, a way of life and a way of death chosen by what you do: Jesus taught it, the Didache catechized converts in it before baptism, and Qumran already held it. In it the kingdom is not a destination after death qualified for by belief, but a present reality within and among people that most walk past without seeing, entered by walking the way.
- against: Matthew 7:21 and the future day of the Son of Man in Luke 17:24 are read as making the kingdom future and entry a matter of faith, and Didache 1:3-2:1 is a later layer.
- answer: Matthew 7:21 puts the line at doing the will of the Father, not at believing, so it is evidence for the Two Ways, not against it. Luke 17:24 describes a future day, and the library holds both: present now and prayed toward. Even granting the Didache's late layer, the editor who added Jesus sayings added more conduct, not a creed.
- limit: The library does not deny a future consummation (present and coming, both), grants that entos hymon can mean among you, and concedes the Didache has a late layer.
- evidence:
  - christianity/Incoming/kjv/42-luke.md | the kingdom of God is within you | the kingdom is present
  - christianity/Incoming/kjv/42-luke.md | this do, and thou shalt live | salvation answered with commandments
  - christianity/Incoming/didache-full-text.md | two ways, one of life | the oldest catechism opens with the Two Ways
  - christianity/Incoming/gospel-of-thomas-full-text.md | spread out upon the earth | the kingdom unseen but here
  - christianity/dead-sea-scrolls/Incoming/dead-sea-scrolls-selected-texts.md | spirits of truth and injustice | the Two Ways predates Christianity
- research:
  - questions/two-ways-kingdom-within.md → 4. The Didache: the oldest Christian catechism opens with the Two Ways, not a creed
  - questions/two-ways-kingdom-within.md → 3. The kingdom is here, inside and outside, unseen
  - questions/two-ways-kingdom-within.md → "'Within you' is a mistranslation — *entos hymon* means 'among you,' 'in your midst.'"

## sacrifice · Did Jesus oppose animal sacrifice and the Temple?
- status: card sacrifice-culture-vegetarian-jesus
- strength: strong
- level: cornerstone 5
- thesis: sacrifice
- asks: did Jesus oppose animal sacrifice, did Jesus oppose the Temple, cleansing of the Temple, why did Jesus flip the tables, money changers, I desire mercy not sacrifice, did God want sacrifices, animal sacrifice in the Bible, why was Jesus killed, did Jesus keep Passover, Lamb of God, is Jesus the final sacrifice, did the first Christians sacrifice, Jeremiah 7:22
- position: Yes. Jesus stood in the prophetic tradition that rejected animal sacrifice as something God never asked for: he quoted Hosea's mercy, not sacrifice twice, praised the scribe who put love above all burnt offerings, and shut down the sacrificial trade in the Temple while quoting Jeremiah 7, the chapter where God denies commanding burnt offerings, an act that led to his death. His brother James and the Nazarene-Ebionite successors held sacrifice unlawful, so reading his death as the blood sacrifice God required inverts what he opposed.
- against: Matthew 8:4 sends the healed leper to offer the gift that Moses commanded, Luke 22:15 has him eager to keep Passover, Matthew 5:17 says he came not to destroy the Law, and Acts 21:23-26 has James arrange Temple offerings.
- answer: The leper is sent to the priest after Jesus has already healed him, free and outside the system, as a testimony to them; the offering restores a quarantined man to civic life. Jesus kept Passover, but no gospel narrates him eating the lamb: what all three Synoptics narrate is bread and wine. Matthew 5:17 keeps the Law the way the prophets kept it, rejecting the cult inside the covenant, the position Jesus praised in Mark 12:33-34. Acts 21 is Luke's account of James, not the teaching of Jesus.
- limit: The claim is about where Jesus located God's requirement, not that he boycotted all ritual; he sent the leper to the priest, assumed an altar in Matthew 5:24 and kept Passover, and the Hosea citations are Matthew-only.
- evidence:
  - christianity/Incoming/kjv/40-matthew.md | I will have mercy, and not sacrifice | he quotes Hosea against sacrifice
  - christianity/Incoming/kjv/24-jeremiah.md | I spake not unto your fathers | God denies commanding burnt offerings
  - christianity/Incoming/kjv/41-mark.md | carry any vessel through the temple | he blocks the Temple traffic
  - christianity/Incoming/kjv/41-mark.md | more than all whole burnt offerings and sacrifices | the scribe he says is near the kingdom
  - christianity/Incoming/clementine-recognitions-full-text.md | the true Prophet, who was to reject at once the | the successors' memory of the true Prophet
  - christianity/Incoming/epiphanius-panarion-book-1-full-text.md | I have come to do away with the sacrifices | the Ebionite gospel, via a hostile witness
- research:
  - questions/sacrifice-culture-vegetarian-jesus.md → 1. He said it himself — twice — and told his critics to go study it
  - questions/sacrifice-culture-vegetarian-jesus.md → 2. The Temple action was an attack on the sacrifice trade, not on exchange rates
  - questions/sacrifice-culture-vegetarian-jesus.md → "Jesus commands a Temple sacrifice. Matthew 8:4, Mark 1:44, Luke 5:14 — 'Go, show yourself to the priest, and offer the gift that Moses commanded.' Triple-attested red text. Your thesis is dead."

## diet · Did Jesus eat meat or fish? Was he vegetarian?
- status: card sacrifice-culture-vegetarian-jesus
- strength: leans
- level: finding
- thesis: no-flesh
- asks: was Jesus a vegetarian, was Jesus vegan, did Jesus eat meat, did Jesus eat fish, what did Jesus eat, did Jesus eat lamb at Passover, loaves and fishes, the risen Jesus ate fish, Christspiracy
- position: Probably not. The evidence points to a Jesus who ate no flesh. For the people around and after him the case is strong (see table): James per Hegesippus, Matthew per Clement of Alexandria, Peter per the Clementine Homilies, the disciples per Eusebius; his successors held meat unlawful, and the Ebionites wrote a refusal of Passover meat into their gospel. For Jesus himself it leans the same way and stops short of proof, and the gospel fish texts are weaker than they look.
- against: Luke 24:42-43 has the risen Jesus eat broiled fish (textually secure), John 21:9-13 has him serve fish, and the feedings of the multitudes multiply fish.
- answer: The fish texts are the other side's best evidence, and they are weaker than they look. Recalling the feedings, Jesus names only the loaves (Mark 8:19). Luke 24:42-43 is the risen Jesus proving he is not a spirit, a demonstration rather than a menu, in a chapter where some manuscripts also add a honeycomb. Against a few narrated meals stand the people who ate with him every day, his brother, Matthew, Peter and the disciples, all remembered as abstaining from flesh, and a successor community that held it unlawful.
- limit: The library cannot prove what was on Jesus's own plate; no source records his diet directly, so this is a reading of the people around him, not a record of his meals. Exactly what he ate stays open in the thesis.
- evidence:
  - christianity/Incoming/witnesses-on-flesh-and-sacrifice-selected-texts.md | nor did he eat flesh | James, per Hegesippus
  - christianity/Incoming/witnesses-on-flesh-and-sacrifice-selected-texts.md | the apostle Matthew partook of seeds, and nuts, and vegetables, without flesh | Matthew, per Clement of Alexandria
  - christianity/Incoming/clementine-homilies-full-text.md | I use only bread and olives, and rarely pot-herbs | Peter's table
  - christianity/Incoming/witnesses-on-flesh-and-sacrifice-selected-texts.md | abstinence from wine and meat | the disciples, per Eusebius
  - christianity/Incoming/epiphanius-panarion-book-1-full-text.md | I have not longed with longing to eat meat this Passover | the Ebionite gospel's Passover line
  - christianity/Incoming/kjv/42-luke.md | a piece of a broiled fish | the strongest text against
- research:
  - questions/sacrifice-culture-vegetarian-jesus.md → 4. The people closest to him held the same line
  - questions/sacrifice-culture-vegetarian-jesus.md → "Jesus ate fish — Luke 24:42–43 — and he fed thousands with fish. The vegetarian claim is fiction."
  - questions/nazarene-sect-sacrifice-and-diet.md → What to concede, early and in your own words
- talks:
  - podcast-archive/kameron-waters/09-the-gospel-catch-something-fishy-about-jesus-dinner.md | Kam's film on the whole fish question: the catch, the feeding, Luke 24, John 21 and the bread with James | brief
  - podcast-archive/craig-wescoe/creation-care-church/019-friday-night-live-19-jesus-and-fish-in-the-new-testament.md | Craig Wescoe goes through every fish passage in the New Testament
- leads:
  - christianity/Incoming/jerome-lives-of-illustrious-men-full-text.md | brake and gave to James the Just | the Gospel according to the Hebrews, quoted by Jerome: the risen Jesus breaks bread with James

## table · Were James, Peter and the disciples vegetarian?
- status: draft
- strength: strong
- level: finding
- thesis: no-flesh
- asks: did the disciples eat meat, did the apostles eat meat, was James vegetarian, was Peter vegetarian, was Matthew vegetarian, did the first Christians eat meat, were the first Christians vegetarian, Ebionites meat, what did James eat, what did Peter eat, who in the early church ate no meat
- position: No, by the record we have. The people closest to Jesus and the community that came after him are remembered as eating no flesh: his brother James per Hegesippus, Matthew per Clement of Alexandria, Peter in the Clementine Homilies, the disciples per Eusebius, and the Ebionites by the report of Epiphanius, who was writing against them. Paul knew believers who ate only herbs, and in 314 a council was still dealing with clergy who abstained.
- against: Every one of these witnesses writes a century or more after the people described, and two of them come through Eusebius in the fourth century. Peter and several of the Twelve were fishermen and John 21 has them haul in a catch. In Romans 14 Paul calls the one who eats only herbs weak. Acts 21 shows James's church inside Temple observance, and the reason Epiphanius reports for Ebionite abstention is purity, not mercy to animals.
- answer: The witnesses are late, and they are also several, independent of one another and from different places, and one of them is hostile: Epiphanius had no reason to invent a diet for people he was condemning. Nobody in the record remembers James, Peter or Matthew the other way. The fishing is their trade before the call, and no text shows what they ate after it. Paul calling the abstainers weak is evidence that they were there in his own congregations. The purity reason is conceded: the finding is that they ate no flesh, not why.
- limit: This is a finding about the people around and after Jesus, not about Jesus himself (see diet), and not a claim that every disciple abstained. The witnesses are second to fourth century, the Homilies are a later book built on older material, and Ancyra shows abstaining clergy, not a suppressed apostolic rule.
- evidence:
  - christianity/Incoming/witnesses-on-flesh-and-sacrifice-selected-texts.md | nor did he eat flesh | James, per Hegesippus
  - christianity/Incoming/witnesses-on-flesh-and-sacrifice-selected-texts.md | the apostle Matthew partook of seeds, and nuts, and vegetables, without flesh | Matthew, per Clement of Alexandria
  - christianity/Incoming/clementine-homilies-full-text.md | I use only bread and olives, and rarely pot-herbs | Peter's table
  - christianity/Incoming/witnesses-on-flesh-and-sacrifice-selected-texts.md | abstinence from wine and meat | the disciples, per Eusebius
  - christianity/Incoming/epiphanius-panarion-book-1-full-text.md | since Ebion himself and the Ebionites abstain from these | a hostile witness to Ebionite abstention
  - christianity/Incoming/kjv/45-romans.md | another, who is weak, eateth herbs | Paul's congregations held abstainers
  - christianity/Incoming/witnesses-on-flesh-and-sacrifice-selected-texts.md | presbyters and deacons who abstain from flesh shall taste of it | abstaining clergy still in 314
- research:
  - questions/sacrifice-culture-vegetarian-jesus.md → 4. The people closest to him held the same line
  - questions/nazarene-sect-sacrifice-and-diet.md → What to concede, early and in your own words

## resurrection · What does the resurrection evidence support?
- status: card resurrection
- strength: strong
- level: finding
- asks: did Jesus rise from the dead, is the resurrection real, is the resurrection historical, the empty tomb, do I have to believe in the resurrection, bodily resurrection, Easter, he is risen, minimal facts, the disciples died for it, 1 Corinthians 15, five hundred witnesses, ending of Mark, post-resurrection appearances, what happened after the crucifixion
- position: Something happened after the crucifixion that convinced Jesus's followers he was alive and vindicated, and the sources do not show exactly what; the sources describe appearances, not an examined body, inconsistently and in growing detail the later they were written. Its firm claim is narrower: salvation in Jesus's own teaching never depends on believing a historical event, and in the forty days after the resurrection he commissions repentance, forgiveness and the kingdom, never belief in his death as payment; making the event a condition of salvation is Pauline and Nicene.
- against: 1 Corinthians 15:14 says if Christ be not risen your faith is also vain, 1 Corinthians 15:6 lists five hundred witnesses, and Luke 24:26 says Christ ought to have suffered.
- answer: 1 Corinthians 15:14 is Paul's test inside Paul's system; asked how to obtain eternal life, Jesus said keep the commandments. The five hundred are never named and appear once, in a list in a letter: testimony to conviction, which the library grants, not a forensic finding. Luke 24:26 makes the suffering necessary as scripture fulfilled, and the commission in the same chapter is repentance and remission of sins, not belief in a payment.
- limit: The library does not say the resurrection did not happen, and grants that the 1 Corinthians 15 creed is very early and that the followers were convinced fast.
- evidence:
  - christianity/Incoming/kjv/40-matthew.md | observe all things whatsoever I have commanded you | the risen Jesus commissions his commandments
  - christianity/Incoming/kjv/43-john.md | Whose soever sins ye remit | forgiveness handed to his friends
  - christianity/Incoming/kjv/42-luke.md | repentance and remission of sins | the commission is repentance
  - christianity/Incoming/kjv/41-mark.md | for they were afraid | the earliest gospel narrates no appearance
  - christianity/Incoming/kjv/46-1-corinthians.md | he was seen of Cephas | the earliest list is of appearances
- research:
  - questions/resurrection.md → 1. The risen Jesus commissions commandments, forgiveness, and the kingdom — and never belief in a mechanism
  - questions/resurrection.md → 4. The earliest gospel *promises* an appearance and then narrates none — and the later gospels can't agree on where it happened
  - questions/resurrection.md → "If Christ has not been raised, your faith is futile — 1 Corinthians 15:14. The whole thing collapses without it."

## inerrancy · Is the Bible inerrant?
- status: card is-the-bible-inerrant
- strength: strong
- level: finding
- thesis: words-first
- asks: is the Bible inerrant, is the Bible without error, is the Bible infallible, is the Bible the word of God, is every word of the Bible true, is the Bible literally true, are there contradictions in the Bible, can I trust the Bible, all scripture is inspired, 2 Timothy 3:16, the scripture cannot be broken, who decided what books are in the Bible, was the Bible changed, original manuscripts, Chicago Statement
- position: No. The Bible is inspired, and it is not inerrant in the modern sense: a faithful witness and an uneven one, faithful enough to trust and uneven enough to need discernment. Jesus himself ranked scripture, called a law of Moses a concession to hard hearts and overrode others, the canon disagrees with itself in places, and the gospels grew over time; the old belief in error-free authors hardened into a test of every historical and scientific detail only in modern American Protestantism (1881, the Chicago Statement of 1978).
- against: John 10:35 (the scripture cannot be broken), Matthew 5:18 (one jot or one tittle), 2 Timothy 3:16 (given by inspiration of God), and the original-autographs defense.
- answer: Scripture has real authority, and the same Jesus who said it cannot be broken called a law of Moses a concession and answered eye for an eye with but I say unto you: unbreakable and ranked, not flat. 2 Timothy 3:16 says inspired and profitable, not error-free, and the scripture it means is the Jewish scriptures. The original-autographs defense fails on disagreements found in every manuscript we have, such as Samuel and Chronicles on who moved David to number Israel.
- limit: The library does not say the Bible is corrupt, untrustworthy or less than inspired, and grants that belief in error-free authors is ancient (Augustine held it).
- evidence:
  - christianity/Incoming/kjv/41-mark.md | hardness of your heart he wrote you this precept | Jesus calls a law of Moses a concession
  - christianity/Incoming/kjv/40-matthew.md | hang all the law and the prophets | Jesus ranks scripture
  - christianity/Incoming/kjv/10-2-samuel.md | he moved David against them | the LORD moves David
  - christianity/Incoming/kjv/13-1-chronicles.md | Satan stood up against Israel | a later writer changes it to Satan
  - christianity/Incoming/jerome-letters-full-text.md | the Latin manuscripts of the Scriptures are proved to be faulty | an ancient reader saw the faulty copies
- research:
  - questions/is-the-bible-inerrant.md → 1. Jesus ranked scripture, and in places overrode it
  - questions/is-the-bible-inerrant.md → 2. The canon disagrees with itself, and later writers corrected earlier ones
  - questions/is-the-bible-inerrant.md → 8. Why it matters: a flat book lets any verse outvote Jesus

## torah · What did Jesus teach about the Law?
- status: card jesus-and-the-torah
- strength: strong
- level: finding
- thesis: two-ways
- asks: did Jesus abolish the law, did Jesus keep the Torah, did Jesus keep the Law of Moses, fulfill the law, do Christians have to keep the law, Old Testament law, the Sabbath, food laws, kosher, Mark 7 all foods clean, jot and tittle, weightier matters of the law, faith vs works, the greatest commandment, Moses' seat
- position: He kept it and ranked it. Jesus was a Torah-observant Jewish teacher who intensified the Law's ethical core and ranked its ritual and purity rules beneath it, never abolishing or voiding it: where ritual and mercy collide, mercy is what the ritual was for. That is a Jewish prophetic argument made inside the covenant, so the faith-versus-works frame was never his question; his question was which part of the Law is load-bearing, and he answered justice, mercy and faithfulness.
- against: Mark 7:19 (purging all meats, read as declaring all foods clean), Gospel of Thomas 14, and Matthew 8:4 with the Mosaic offering.
- answer: Mark 7:19 and Thomas 14 both put purity below the heart, which is the card's own point: a thing can be ritually clean and still be wrong to do. The healed leper is sent to the priest as a testimony after a free healing, the civil statute obeyed and the atonement machinery bypassed. Ranking the Law is not leaving it: he says to do the weightier matters without leaving the others undone.
- limit: The library does not claim Jesus dropped ritual (he says do the weightier matters without leaving the others undone) and does not claim he told Gentiles whether to keep Sabbath and food laws.
- evidence:
  - christianity/Incoming/kjv/40-matthew.md | one jot or one tittle | he keeps the Law
  - christianity/Incoming/kjv/40-matthew.md | and not to leave the other undone | weightier matters, others kept
  - christianity/Incoming/kjv/41-mark.md | The sabbath was made for man | arguing from inside the Law
  - christianity/Incoming/kjv/41-mark.md | Thou art not far from the kingdom of God | the Law summarizes itself
  - christianity/Incoming/clementine-homilies-full-text.md | earth do not belong to the law in reality | earliest Jewish-Christian reading of Matthew 5:17
- research:
  - questions/jesus-and-the-torah.md → 1. He says it himself, and then raises the bar
  - questions/jesus-and-the-torah.md → 2. The ranking criterion, stated out loud, with both halves kept
  - questions/jesus-and-the-torah.md → "Mark 7:19 — 'thus he declared all foods clean.' That kills your vegetarian Jesus *and* James's Acts 15 food decrees."

## john · How do we read the Gospel of John?
- status: card how-we-read-john
- strength: strong
- level: cornerstone 1
- thesis: words-first
- asks: is the Gospel of John reliable, is John historical, John 3:16, whoever believes in me, I am the way the truth and the life, John 14:6, eat my flesh and drink my blood, John 6:53, John vs the Synoptics, why is John different, who wrote John, you cite John when it helps, Lamb of God, belief in Jesus for salvation
- position: John is a theologically developed interpretive gospel of about 90-110 CE, as critical scholarship reads it, whose author says he wrote so that you may believe. So its long discourses are the least likely gospel material to be verbatim, the library cites John mainly where a line runs against John's own interest, and the belief-as-condition verses, where John's interest is strongest, are the weakest candidates for the historical Jesus.
- against: John 3:16 (whosoever believeth in him), John 14:6 (no man cometh unto the Father, but by me), John 6:53, and John 20:28 (My Lord and my God).
- answer: Every belief-as-condition verse is in John alone, not in Mark, Matthew, Luke, Thomas or the Didache, and John says he wrote to produce belief. In the other gospels, asked how to be saved, Jesus answers with commandments, love and mercy, and John itself keeps judgment by deeds and keep my commandments. On 6:53 John answers itself ten verses later, the flesh profiteth nothing; on 20:28, the same chapter has Jesus call the Father my God and your God.
- limit: The library does not throw John out; it applies the rule both ways, and it costs the library several Johannine verses it likes, which it lists.
- evidence:
  - christianity/Incoming/kjv/43-john.md | that ye might believe that Jesus is the Christ | John states his persuasive purpose
  - christianity/Incoming/kjv/43-john.md | the preparation of the passover | John moves the crucifixion for theology
  - christianity/Incoming/kjv/43-john.md | the flesh profiteth nothing | John de-literalizes eat my flesh
  - christianity/Incoming/kjv/43-john.md | my Father is greater than I | against-interest line John kept
- research:
  - questions/how-we-read-john.md → 1. John states a persuasive purpose, in the text, in the author's own voice
  - questions/how-we-read-john.md → 5. Which makes the against-interest material in John *stronger*, not weaker
  - questions/how-we-read-john.md → The honest cost — what this principle takes from us

## thomas · How reliable is the Gospel of Thomas?
- status: card the-gospel-of-thomas
- strength: leans
- level: finding
- thesis: words-first
- asks: is the Gospel of Thomas real, is Thomas reliable, when was Thomas written, how old is the Gospel of Thomas, why isn't Thomas in the Bible, is Thomas Gnostic, Nag Hammadi, lost gospels, Thomas 114, make herself male, sayings gospel, Oxyrhynchus, Goodacre, secret sayings of Jesus
- position: Thomas is a real, ancient, independently circulating collection of 114 sayings with no narrative, passion, atonement or apocalypse, best read as a kernel of early sayings inside a late, accreted collection. Mainstream dating is about 140 CE and 50-70 CE is a minority view, so Thomas is used as corroboration where it parallels the Synoptics and as evidence of an early community, never as standalone proof.
- against: Thomas 114 (make herself male), the body-despising and world-as-corpse sayings, Goodacre's case that Thomas knew the finished Synoptics, and the church's exclusion of it as Gnostic.
- answer: Saying 114 is read aloud first: it is the likeliest late addition, Peter speaks the exclusion and Jesus overrules it, and the same layering tool applies to 1 Corinthians 14:34-35. The world-hating sayings belong to the later ascetic layer, and the canon has lines as hard (Luke 14:26). Goodacre's dependence case is exactly why Thomas is used only as a second witness, and subtract Thomas entirely and every argument still stands on the red text.
- limit: The library does not defend every saying (it names ones it would not read aloud) and does not need Thomas: subtract it and every argument still stands on the red text.
- evidence:
  - christianity/Incoming/gospel-of-thomas-full-text.md | spread out upon the earth | the kingdom saying paralleling Luke 17
  - christianity/Incoming/kjv/42-luke.md | cometh not with observation | the Synoptic parallel
  - christianity/Incoming/gospel-of-thomas-full-text.md | the sower went out | the Sower without the allegory
  - christianity/Incoming/gospel-of-thomas-full-text.md | every woman who will make herself male | the saying the library does not defend
- research:
  - questions/the-gospel-of-thomas.md → 2. The dating debate, stated accurately
  - questions/the-gospel-of-thomas.md → 4. The use that's actually bulletproof: multiple attestation
  - questions/the-gospel-of-thomas.md → "Thomas 114. Read it out loud and you're done."

## method · How does the library decide what Jesus actually said?
- status: card method-and-criteria
- strength: strong
- level: cornerstone 1
- thesis: how-we-argue
- asks: how do you decide what Jesus said, you pick and choose, cherry-picking, canon within a canon, is the Bible corrupted, was the Bible changed, Marcion, redaction criticism, criterion of embarrassment, multiple attestation, historical Jesus, Jesus Seminar, Jefferson Bible, which parts of the Bible do you trust, what would change your mind, red letters
- position: The library uses a stated, public method applied the same way to passages it likes and dislikes: multiple independent attestation, the direction of redaction (distrusting edits that move toward the editor's theology and away from his source), the criterion of embarrassment, and the manuscript record. It does not call the Bible corrupt; it says the text has an editorial history visible at specific, nameable seams that textual critics of every persuasion document, and an early Jewish-Christian precedent for asking the question in the Clementines.
- against: The charge is a canon within a canon, Marcion again, or an unfalsifiable criterion that labels any unwelcome verse as redaction, such as Mark 7:19 or Luke 22:20.
- answer: Marcion cut the Hebrew scriptures and the God of Israel; the library keeps both and ranks them the way Jesus did, from inside the covenant, Marcion's photographic negative. The criterion can lose: it keeps Mark 10:45 and Mark 10:18 against the library's interest, and it predicts which witnesses lack Matthew's for the remission of sins, as Luke does. A published, falsifiable criterion beats a silent one.
- limit: The library does not claim the Bible is corrupt, and its criterion costs it verses (it keeps Mark 10:45 and Mark 10:18 as authentic).
- evidence:
  - christianity/Incoming/kjv/41-mark.md | my blood of the new testament, which is shed for many | Mark's cup saying
  - christianity/Incoming/kjv/40-matthew.md | for the remission of sins | Matthew's addition to Mark
  - christianity/Incoming/kjv/41-mark.md | a ransom for many | the verse the criterion keeps against interest
  - christianity/Incoming/clementine-homilies-full-text.md | Be ye prudent money-changers | the ancient criterion
  - christianity/Incoming/kjv/24-jeremiah.md | the pen of the scribes is in vain | scribal alteration named in scripture
- research:
  - questions/method-and-criteria.md → 1. The criterion, in one sentence — and both test cases, so you can check it
  - questions/method-and-criteria.md → 2. The criterion costs us things — which is how you know it isn't a preference
  - questions/method-and-criteria.md → "You've reinvented Marcion. Same canon surgery, same anti-sacrifice God, same discarded Hebrew cult — you just cut Paul instead of the Jews."

## grace · What do you offer someone who has failed?
- status: card what-we-actually-offer
- strength: strong
- level: cornerstone 6
- thesis: forgiveness
- asks: what about grace, is salvation by works, works righteousness, I've failed, I've ruined my life, am I too far gone, can I be forgiven, how is forgiveness received, the thief on the cross, the prodigal son, deathbed repentance, be perfect as your Father is perfect, what do you say at a funeral, what saves, what actually saves, repentance
- position: Everything, and faster than the transaction model allows. Jesus forgave on the spot, before restitution, without altar, priest or blood, for the worst-placed people around him; the welcome is free and the life that follows is real, and repentance is a turn available in a second to anyone still breathing, as the thief on the cross shows.
- against: Matthew 5:48 (Be ye therefore perfect) is read as an impossible standard that requires a substitute, and Luke 13:23-24 asks whether few are saved.
- answer: Be perfect is a horizon, not a bar, and the earliest Christians heard it that way, adding that if you cannot, do what you can (Didache 6:2). Asked whether few are saved, Jesus declined the headcount and told the asker to strive at his own door. The thief on the cross had nothing left to give and was welcomed that day.
- limit: The library does not teach that people earn God's welcome by good deeds, and it also does not offer a mechanism that makes the turning optional.
- evidence:
  - christianity/Incoming/kjv/42-luke.md | shalt thou be with me in paradise | the thief, with nothing left to give
  - christianity/Incoming/kjv/42-luke.md | when he was yet a great way off | the father runs first
  - christianity/Incoming/kjv/42-luke.md | God be merciful to me a sinner | the tax collector goes home justified
  - christianity/Incoming/kjv/41-mark.md | thy sins be forgiven thee | forgiveness with no altar or priest
  - christianity/Incoming/didache-full-text.md | then do what you can | oldest pastoral instruction
- research:
  - questions/what-we-actually-offer.md → 1. Luke 23:43 — the verse that settles the performance question
  - questions/what-we-actually-offer.md → 6. How forgiveness is received: you participate in it
  - questions/what-we-actually-offer.md → "'Be perfect as your Father is perfect.' That's an impossible standard, which is exactly why you need substitution."

## nazarene-sect · Did Jesus belong to a Nazarene sect that rejected sacrifice and meat?
- status: draft
- strength: leans
- level: finding
- thesis: no-flesh
- asks: Nazarene sect, Nazarenes and meat, Nazarenes and sacrifice, were the Nazarenes vegetarian, Ebionites vegetarian, Jewish Christians and sacrifice, did the early church reject sacrifice, Nasaraeans, Clementine Recognitions, Clementine Homilies, James the Just diet, Romans 14:2 weak eateth herbs, Council of Ancyra, vegetarian early Christians, Christspiracy
- position: Yes for the movement: the community that claimed succession from Jesus through his brother James rejected sacrifice and abstained from flesh, attested by the very writers trying to discredit it; the sacrifice half is strong and also has red-text support about Jesus himself, while the flesh half rests on sect-level witnesses. Jesus's membership in that stream is argued from structure and succession and is the contested part.
- against: Luke 24:42-43 (textually secure fish), Gospel of Thomas 14 and Q 10:8 (eat what is set before you), Jesus called a winebibber, and Acts 21:23-26 with James paying for Temple offerings.
- answer: Hostile witnesses agreeing on details they had no motive to invent is the strongest kind of ancient evidence. Eat what is set before you is mission hospitality about ritual cleanness, not a ruling on killing animals, and the same saying in Thomas dismisses fasting and prayer, which nobody takes as a rule. Winebibber is the critics' insult, quoted to show they would say anything. Acts 21 still places James's church in Torah observance, the opposite of Paul's freedom from it.
- limit: The library reads the evidence as pointing to a Jesus who ate no flesh but claims no proof of what he ate (see diet), concedes Qumran was not anti-sacrifice, that the Hosea citations are Matthew-only, that only Jerome says the Essenes ate no flesh (crediting Josephus, who doesn't), and that Ancyra Canon 14 shows abstaining clergy rather than suppressed apostolic vegetarianism.
- evidence:
  - christianity/Incoming/clementine-homilies-full-text.md | of animals, not wishing them to be slain | the killing objected to, not only the altar
  - christianity/Incoming/clementine-recognitions-full-text.md | the true Prophet, who was to reject at once the | the true Prophet ends sacrifice
  - christianity/Incoming/witnesses-on-flesh-and-sacrifice-selected-texts.md | nor did he eat flesh | James, per Hegesippus
  - christianity/Incoming/epiphanius-panarion-book-1-full-text.md | since Ebion himself and the Ebionites abstain from these | hostile witness to Ebionite abstention
  - christianity/Incoming/kjv/45-romans.md | another, who is weak, eateth herbs | Paul's congregations held abstainers
  - christianity/Incoming/witnesses-on-flesh-and-sacrifice-selected-texts.md | presbyters and deacons who abstain from flesh shall taste of it | abstaining clergy still in 314
- research:
  - questions/nazarene-sect-sacrifice-and-diet.md → Parse the thesis correctly first — it decides everything
  - questions/nazarene-sect-sacrifice-and-diet.md → What to concede, early and in your own words
  - questions/nazarene-sect-sacrifice-and-diet.md → HOLE 3 — Thomas 14 and Q 10:8. The best weapons against us, in our own `Incoming/` folder.

## nonviolence · Did the first Christians refuse to kill?
- status: draft
- strength: strong
- level: finding
- asks: should Christians go to war, can a Christian be a soldier, pacifism, nonviolence, war, violence, military service, self-defense, turn the other cheek, should Christians fight, sword, killing in war, just war, Constantine
- position: For roughly three centuries, the church writers who addressed the question taught that followers of Jesus do not kill: Justin, Tertullian, Origen, Clement, Hippolytus, Lactantius and Arnobius all say so, and the church order attributed to Hippolytus turned away soldiers who would not give up killing. The reversal came after Constantine, and the just war theory came later with Augustine. That teaching is the one closest to Jesus, who told Peter to put away his sword.
- against: Jesus told the disciples to buy a sword (Luke 22:36), John the Baptist told soldiers to be content with their wages rather than leave the army (Luke 3:14), the centurion Cornelius was baptized with no word about his post (Acts 10), and Paul says the ruler does not bear the sword in vain (Romans 13:4).
- answer: When the disciples answer the sword saying with two swords Jesus says it is enough, and hours later he tells Peter to put his sword away, for all who take the sword perish by it. John the Baptist and Cornelius show soldiers being welcomed, not killing being blessed, and Romans 13 is Paul on the state, not Jesus on his followers. The writers closest to Jesus in time read him as forbidding killing, and they said so for three centuries.
- limit: The library does not claim every early Christian refused military service, since Christian soldiers appear in second and third century inscriptions and in Tertullian, and it does not tell a modern reader what to do in a particular conflict.
- evidence:
  - christianity/Incoming/kjv/40-matthew.md | for all they that take the sword shall perish with the sword | Jesus to Peter at the arrest
  - christianity/Incoming/didache-full-text.md | turn to him the other too, and you will be perfect | first lesson of the earliest church manual
  - christianity/Incoming/justin-martyr-first-apology-full-text.md | refrain from making war upon our enemies | Justin, c. 155, on Christian practice
  - christianity/Incoming/justin-martyr-dialogue-with-trypho-full-text.md | our swords into ploughshares, and our spears into implements of tillage | Isaiah 2:4 claimed as fulfilled in the church
  - christianity/Incoming/kjv/23-isaiah.md | nation shall not lift up sword against nation | the prophecy the fathers applied to themselves
- research:
  - christianity/early-christian-pacifism-before-constantine.md → What the Church Fathers Said
  - christianity/early-christian-pacifism-before-constantine.md → The Constantine Reversal

## fasting · Did Jesus and the first church fast?
- status: draft
- strength: strong
- level: finding
- asks: fasting, did Jesus fast, should Christians fast, prayer and fasting, this kind goes out, Wednesday and Friday fast, Lent, was fasting removed from the Bible, Mark 9:29, Matthew 17:21, going without food, spiritual discipline
- position: Fasting belongs to the original practice, not to a later add-on. Jesus fasted, taught his followers how to fast, and said they would fast once he was gone; Acts shows the first church fasting before decisions, and the Didache sets two fast days a week and a fast before baptism.
- against: The disciples of Jesus did not fast while he was with them and he was called a glutton and a winebibber for eating freely (Mark 2:18-19, Matthew 11:19), and the oldest manuscripts lack the words and fasting in Mark 9:29 and lack Matthew 17:21 altogether.
- answer: Jesus answered that objection himself: the guests do not fast while the bridegroom is with them, and then shall they fast. The manuscript point is real and granted; the case for fasting never needed Mark 9:29, because it rests on the Sermon on the Mount, Acts and the Didache.
- limit: The library does not establish that fasting was deliberately edited out of the Bible: most text critics judge and fasting in Mark 9:29 a scribal addition, the claim that every church father quotes it lacks citations, and Orthodox and Catholic Christians still keep fasts.
- evidence:
  - christianity/Incoming/kjv/40-matthew.md | Moreover when ye fast, be not, as the hypocrites | when, not if, in the Sermon on the Mount
  - christianity/Incoming/kjv/40-matthew.md | and then shall they fast | Jesus predicts his followers will fast
  - christianity/Incoming/didache-full-text.md | but you should fast on Wednesdays and Fridays | twice-weekly fast in the earliest manual
  - christianity/Incoming/didache-full-text.md | the one being baptized must fast | fasting before baptism
  - christianity/Incoming/kjv/44-acts.md | And when they had fasted and prayed | first church fasts before sending Barnabas and Saul
  - christianity/Incoming/clementine-homilies-full-text.md | help is abstinence, and fasting, and suffering of affliction | Jewish-Christian tradition on fasting
- research:
  - christianity/fasting-removed-from-bible.md → What Jesus Actually Said About Fasting
  - christianity/fasting-removed-from-bible.md → Early Church Practice

## communion · What did the earliest communion celebrate?
- status: draft
- strength: leans
- level: finding
- asks: communion, Lord's Supper, Eucharist, mass, the bread and wine, this is my body, this is my blood, eat my flesh, transubstantiation, what does communion mean, earliest communion prayer, Didache, breaking bread
- position: The oldest communion prayers that survive, in the Didache, give thanks for the holy vine of David and for the life and knowledge revealed through Jesus, with no body, no blood and no mention of his death; the account in 1 Corinthians 11 frames the same meal as proclaiming the death of the Lord. The Didache thanksgiving meal preserves an early form of the first community's practice; the death memorial is the layer Paul gives.
- against: The body and blood words are in Mark, the earliest gospel, as well as in Paul (Mark 14:22-24, 1 Corinthians 11:23-26), the letter of Paul is likely older than the written Didache, and John has Jesus say whoever eats his flesh and drinks his blood has eternal life (John 6:53-56).
- answer: The body and blood words are early, in Mark and in Paul, and that is granted. But the Didache prayers are a community's actual liturgy, and they give thanks for the vine of David and for the life and knowledge revealed through Jesus with no death in them at all, an odd thing to write for a church that had always held a death memorial. John 6 answers itself: it is the spirit that quickeneth, the flesh profiteth nothing.
- limit: The library does not say the Didache has no sacrifice language, since chapter 14 calls the assembly a pure sacrifice (of its own offering, never of the death of Jesus), and it does not claim the Didache text is older than Paul, only that its tradition may be.
- evidence:
  - christianity/Incoming/didache-full-text.md | for the holy vine of David, your child | the cup prayer
  - christianity/Incoming/didache-full-text.md | for the life and knowledge which you have revealed through Jesus | the bread prayer
  - christianity/Incoming/didache-full-text.md | first confessing your sins so that your sacrifice may be pure | Didache 14, sacrifice as the assembly's offering
  - christianity/Incoming/kjv/46-1-corinthians.md | This cup is the new testament in my blood | the Pauline cup saying
  - christianity/Incoming/kjv/44-acts.md | breaking bread from house to house, did eat their meat with gladness | the Jerusalem meal as described in Acts
- research:
  - christianity/didache-eucharist-vs-pauline-eucharist.md → Side-by-Side Comparison
  - christianity/didache-eucharist-vs-pauline-eucharist.md → Didache 14: Where the Didache *Does* Say "Sacrifice"

## james-the-just · Who was James, the brother of Jesus?
- status: draft
- strength: strong
- level: cornerstone 3
- thesis: james
- asks: James the Just, brother of Jesus, did Jesus have brothers, siblings of Jesus, who led the church after Jesus, Jerusalem church, Jerusalem council, Epistle of James, faith without works, was Mary a perpetual virgin, cousins of Jesus, first bishop of Jerusalem
- position: James was a brother of Jesus in the plain sense, led the Jerusalem church after the crucifixion, and gave the deciding ruling at the Jerusalem council. Hegesippus remembers him as holy from birth, drinking no wine and eating no meat, wearing linen, and praying in the Temple until his knees hardened. He is the nearest surviving witness to how the family and first community of Jesus lived, a faith of practice summed up in the letter under his name: faith without works is dead.
- against: Catholic and Orthodox tradition reads the brothers as cousins or as sons of Joseph by an earlier marriage, pointing to Jesus entrusting his mother to the beloved disciple (John 19:26-27), and Acts shows James asking Paul to join a Temple purification with offerings (Acts 21:20-26).
- answer: Mark names the brothers alongside Mary with no hint they are cousins, and Paul calls James the brother of the Lord; the cousin and earlier-marriage readings come later, to protect Mary's perpetual virginity. Acts 21 shows James keeping the Temple and the Law, which fits the Hegesippus portrait of a Torah-observant leader praying in the Temple.
- limit: The library does not claim James refused Temple sacrifice (Hegesippus places him in the Temple; his avoidance of sacrifice is an inference from his diet), does not lean on the Gospel of Thomas for an early date, and does not settle who wrote the Epistle of James.
- evidence:
  - christianity/Incoming/eusebius-church-history-full-text.md | nor did he eat flesh | Hegesippus via Eusebius 2.23
  - christianity/Incoming/eusebius-church-history-full-text.md | for he wore not woolen but linen garments | linen, Temple access, constant prayer
  - christianity/Incoming/kjv/48-galatians.md | But other of the apostles saw I none, save James the Lord | Paul calls him the brother of the Lord
  - christianity/Incoming/kjv/41-mark.md | the brother of James, and Joses | the family named in Mark 6:3
  - christianity/Incoming/kjv/44-acts.md | Wherefore my sentence is | James gives the council ruling
  - christianity/Incoming/kjv/59-james.md | faith without works is dead | the teaching under his name
- research:
  - christianity/james-the-just-key-to-understanding-jesus.md → The Hegesippus Portrait
  - christianity/james-the-just-key-to-understanding-jesus.md → James as Church Leader
  - questions/pauls-legitimacy.md → 3. James ruled, and Paul reversed it in writing

## theosis · Which church is closest to what Jesus taught?
- status: draft
- strength: leans
- level: open
- thesis: open
- asks: which denomination is closest to Jesus, best church, Eastern Orthodox, Orthodoxy, theosis, deification, divinization, becoming like God, partakers of the divine nature, ye are gods, Catholic vs Protestant vs Orthodox, salvation as transformation
- position: Of the major surviving churches, Eastern Orthodoxy is closest to the teaching of Jesus on salvation, because its doctrine of theosis treats salvation as a lifelong transformation into the likeness of God, as Irenaeus put it, rather than a legal transaction, and it gives works the weight the Letter of James gives them. Closest is not identical.
- against: Paul says a person is justified by faith apart from works and saved by grace, not of works (Romans 3:28, Ephesians 2:8-9), and Western critics read theosis as a later Greek philosophical development rather than the plain gospel.
- answer: Faith apart from works is Paul, and asked how to inherit life Jesus answered with commandments. Theosis is not a late Greek import: Irenaeus states it around 180, 2 Peter calls believers partakers of the divine nature, and Jesus prays that his followers be one in the Father as he is.
- limit: The library does not endorse the Orthodox institution or say it preserves the Nazarene original: Orthodoxy keeps Paul as scripture, the fourth century creeds, and a meat-eating lay life, and the famous Athanasius line is not in a text the library holds.
- evidence:
  - christianity/Incoming/irenaeus-against-heresies-full-text.md | that He might bring us to be even what He is Himself | Irenaeus, c. 180, the theosis formula
  - christianity/Incoming/kjv/61-2-peter.md | partakers of the divine nature | the New Testament anchor
  - christianity/Incoming/kjv/40-matthew.md | Be ye therefore perfect, even as your Father | salvation as becoming
  - christianity/Incoming/kjv/43-john.md | I said, Ye are gods | Jesus quoting Psalm 82
  - christianity/Incoming/kjv/43-john.md | that they also may be one in us | union as the goal
- research:
  - christianity/eastern-orthodox-theosis-closest-to-original.md → What Is Theosis?
  - christianity/eastern-orthodox-theosis-closest-to-original.md → What Eastern Orthodoxy Gets Right (and Wrong)

## christian-zionism · Must Christians support the modern State of Israel?
- status: held back
- strength: leans
- level: finding
- asks: Christian Zionism, support Israel, bless Israel and be blessed, Genesis 12:3, those who curse Israel, is modern Israel biblical prophecy, 1948 prophecy, Israel and the church, God's chosen people today, Scofield Bible, Palestine, Gaza, should Christians back Israel
- position: The belief that Christians owe unconditional support to the modern State of Israel is not the teaching of Jesus or of the early church. It grew from Protestant restorationist hopes and was hardened into doctrine by the dispensational system of John Nelson Darby in the 1830s and the Scofield Reference Bible of 1909. Genesis 12:3 is spoken to Abram, Paul reads its blessing as reaching all nations through faith, and Jesus said his kingdom is not of this world.
- against: Paul says all Israel shall be saved and that the gifts and calling of God are without repentance (Romans 11:26-29), and the land is promised to the seed of Abraham as an everlasting possession (Genesis 17:8).
- answer: Romans 11 is Paul, and it speaks of one olive tree with branches grafted in, not two peoples on two tracks; Paul himself reads the promise to Abraham's seed as fulfilled in Christ and his heirs. None of it is the teaching of Jesus, who refused a political kingdom.
- limit: The library takes no position on the policies of the modern state or on the standing of the Jewish people before God, and it does not quote the wording of the 1909 Scofield note, which it does not hold.
- evidence:
  - christianity/Incoming/kjv/01-genesis.md | in thee shall all families of the earth be blessed | the promise is spoken to Abram
  - christianity/Incoming/kjv/48-galatians.md | In thee shall all nations be blessed | Paul reads Genesis 12:3 as the gospel to the nations
  - christianity/Incoming/kjv/48-galatians.md | and heirs according to the promise | the heirs are those in Christ
  - christianity/Incoming/kjv/45-romans.md | wert graffed in among them | one olive tree, not two peoples
  - christianity/Incoming/kjv/43-john.md | My kingdom is not of this world | Jesus refuses a political kingdom
- research:
  - christianity/2026-03-08-darby-dispensationalism-deep-dive.md → Christian Zionism
  - christianity/2026-03-08-darby-dispensationalism-deep-dive.md → From Theology to Statehood — The Road to 1948
  - christianity/2026-03-09-combating-christian-zionism-strategy.md → Layer 1: Lead With Jesus's Own Words

## old-testament-violence · Why is God so violent in the Old Testament?
- status: draft
- strength: leans
- level: finding
- asks: violent God of the Old Testament, angry God, did God command genocide, Amalekites, kill every man woman and child, conquest of Canaan, slavery in the Bible, stoning, is the Old Testament God the same as Jesus's Father, Marcion, should I read the Old Testament, wrath of God
- position: Because those commands are human war theology, recorded in scripture, not the voice of the Father Jesus knew. The Old Testament is a library of many voices across a thousand years, not one flat voice, and Jesus ranked it by love of God and neighbor. Commands to destroy whole peoples, infants included, cannot be squared with a Father who sends rain on the just and the unjust or with love your enemies. The library keeps one God, the God of the prophets, not two.
- against: Jesus never names or repudiates a conquest text, he says he came not to destroy the law and the prophets and that not one jot shall pass from the law (Matthew 5:17-18), and the New Testament itself speaks of the wrath of God (Romans 1:18, Revelation 19:15).
- answer: Not one jot passing from the law is said in the sermon where Jesus answers the law with but I say unto you, so permanence never meant every voice ranks equally. He names no conquest text, but he names the standard every text is ranked by: love your enemies, because the Father sends sun and rain on the evil and the good. Wrath in the New Testament is judgment, not a command to kill infants.
- limit: The library does not claim Jesus explicitly rejected these passages, does not follow Marcion in positing a second God, and does not rule on whether the conquest narratives happened as told.
- evidence:
  - christianity/Incoming/kjv/09-1-samuel.md | slay both man and woman, infant and suckling | the Amalekite command
  - christianity/Incoming/kjv/40-matthew.md | Love your enemies, bless them that curse you | the standard Jesus set
  - christianity/Incoming/kjv/40-matthew.md | maketh his sun to rise on the evil and on the good | the Father Jesus describes
  - christianity/Incoming/kjv/40-matthew.md | On these two commandments hang all the law and the prophets | Jesus ranks scripture
  - christianity/Incoming/kjv/24-jeremiah.md | the pen of the scribes is in vain | a prophet says written law was handled by scribes
- research:
  - christianity/old-testament-through-jesus-lens.md → Commanded Genocide
  - questions/is-the-bible-inerrant.md → 1. Jesus ranked scripture, and in places overrode it
  - questions/method-and-criteria.md → "You've reinvented Marcion. Same canon surgery, same anti-sacrifice God, same discarded Hebrew cult — you just cut Paul instead of the Jews."

## shadow-work · Did Jesus teach facing your own darkness?
- status: draft
- strength: open
- level: open
- thesis: open
- asks: shadow work, Jung, facing your dark side, inner demons, projection, judging others, log in your own eye, self-knowledge, know yourself, shame, guilt, original sin, total depravity, self-compassion, bring forth what is within you
- position: Yes. Jesus taught that honest reckoning with what is inside you comes first: take the beam out of your own eye before judging, clean the inside of the cup, welcome the lost son home, and in Thomas, bring forth what is within you and it will save you. It sees the later stress on depravity and shame, from Augustine to Calvin, as turning that inner reckoning into suppression. This is a reading of the sayings, put in modern words.
- against: Jesus also tells people to cut off what causes them to sin (Matthew 5:29-30) and names the heart as the source of evil thoughts (Mark 7:21-23), which reads as repentance and renunciation rather than integration.
- answer: Cutting off what causes you to sin and naming the heart as the source of evil thoughts are themselves inner reckoning: the work starts inside before it judges anyone else. The line the library draws is between facing what is within and despising it; in Luke 15 the father runs to the son before he finishes his confession.
- limit: Shadow, projection and integration are terms of Carl Jung, not of the texts; the Gospel of Thomas as received dates to about 140, and the library does not claim the church lost self-examination altogether.
- evidence:
  - christianity/Incoming/gospel-of-thomas-full-text.md | will save you if you bring it forth from yourselves | Thomas 70
  - christianity/Incoming/gospel-of-thomas-full-text.md | When you come to know yourselves, then you will become known | Thomas 3, self-knowledge
  - christianity/Incoming/kjv/40-matthew.md | first cast out the beam out of thine own eye | judging others starts with yourself
  - christianity/Incoming/kjv/40-matthew.md | cleanse first that which is within the cup | inner before outer
  - christianity/Incoming/kjv/42-luke.md | his father saw him, and had compassion | the lost son welcomed without shame
- research:
  - christianity/shadow-work-missing-half-of-christianity.md → The Gospel of Thomas: The Clearest Statement
  - christianity/shadow-work-missing-half-of-christianity.md → What Went Wrong: Sin/Shame Theology as Shadow Suppression
