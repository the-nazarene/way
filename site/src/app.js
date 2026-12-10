/* The Reading Room — static client. No server, no AI.
   Loads data.json (built by site/build.py), matches a typed question to one of
   the cards with Fuse.js, renders the card and its case board, and opens the
   source text in a reader pane. */

(function () {
  'use strict';

  var DATA = null;
  var fuse = null;
  var fuseLoose = null;
  var current = null;
  var onObjPage = false;
  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  function tierClass(tier) {
    tier = (tier || '').toLowerCase();
    if (tier.indexOf('red text') === 0) return 'red';
    if (tier.indexOf('early church') === 0 || tier.indexOf('jerusalem') === 0 || tier.indexOf('thomas') === 0) return 'green';
    if (tier.indexOf('paul') === 0 || tier.indexOf('what paul') === 0 || tier.indexOf('acts') === 0) return 'blue';
    return '';
  }

  function stampFor(src) {
    var s = el('span', 'stamp ' + (src.status === 'held' ? 'held' : 'not-held'), src.statusText || (src.status === 'held' ? 'HELD' : 'NOT YET HELD'));
    s.style.setProperty('--stamp-tilt', ((Math.random() * 8) - 4).toFixed(1) + 'deg');
    return s;
  }

  function renderPins(listId, sources, cls) {
    var ul = $(listId);
    ul.innerHTML = '';
    sources.forEach(function (src, i) {
      var li = el('li');
      var b = el('button', 'pincard' + (cls ? ' ' + cls : ''));
      b.type = 'button';
      b.style.setProperty('--tilt', (((i % 2) ? -1 : 1) * (1 + (i % 3) * 0.5)).toFixed(1) + 'deg');
      var pin = el('span', 'pin' + (cls === 'against' ? ' red' : ''));
      b.appendChild(pin);
      b.appendChild(el('div', 'tier ' + tierClass(src.tier), (src.tier || '').toUpperCase()));
      b.appendChild(el('div', 'ptitle', src.title || src.ref));
      var quote = src.phrase ? '“' + src.phrase + '”' : (src.note || '').split('. ')[0];
      b.appendChild(el('div', 'pquote', quote));
      var foot = el('div', 'pfoot');
      foot.appendChild(el('span', 'open', 'open →'));
      foot.appendChild(stampFor(src));
      b.appendChild(foot);
      b.addEventListener('click', function () {
        var idx = current.sources.indexOf(src);
        history.replaceState(null, '', '#/' + current.slug + '/' + idx);
        openReader(src);
      });
      li.appendChild(b);
      ul.appendChild(li);
    });
  }

  function copyText(text, btn) {
    var done = function () { var t = btn.textContent; btn.textContent = 'copied'; setTimeout(function () { btn.textContent = t; }, 1400); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.left = '-9999px';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) { /* no clipboard; the text is still selected */ }
    document.body.removeChild(ta);
  }
  function permalink(slug, idx) {
    var base = location.origin + location.pathname;
    return base + '#/' + slug + (idx != null ? '/' + idx : '');
  }
  function citationLine(src) {
    var ref = src.title || src.ref;
    var where = src.passages && src.passages.length ? ref + ', KJV' : (src.edition ? ref + ' (' + src.edition + ')' : ref);
    var quote = src.phrase ? '“' + src.phrase + '” — ' : '';
    return quote + where + ' · ' + permalink(current.slug, current.sources.indexOf(src));
  }

  function drawStrings() {
    var svg = $('strings');
    var board = $('board');
    var q = $('qcard');
    if (!svg || !board || !q || !current) return;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var br = board.getBoundingClientRect();
    var qr = q.getBoundingClientRect();
    var qx = qr.left + qr.width / 2 - br.left;
    var qy = qr.top - br.top + 2;
    var pins = board.querySelectorAll('.pins .pin');
    for (var i = 0; i < pins.length; i++) {
      var pr = pins[i].getBoundingClientRect();
      var px = pr.left + pr.width / 2 - br.left;
      var py = pr.top + pr.height / 2 - br.top;
      var line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', qx); line.setAttribute('y1', qy);
      line.setAttribute('x2', px); line.setAttribute('y2', py);
      var isOther = pins[i].closest('#pinsOther');
      line.setAttribute('stroke', isOther ? '#55555c' : '#d0352a');
      line.setAttribute('stroke-width', '2');
      if (isOther) line.setAttribute('stroke-dasharray', '6 5');
      svg.appendChild(line);
    }
  }

  // Where a card or an answer sits in the thesis (thesis/THESIS.md): its
  // level, and the page behind it on the thesis page when there is one.
  function thesisLink(t) {
    var level = t.level.charAt(0).toUpperCase() + t.level.slice(1);
    var a = el('a', null, level + (t.title ? ' · ' + t.title : '') + ' →');
    a.href = 'thesis.html#/' + (t.page || '');
    return a;
  }

  function renderCard(card) {
    current = card;
    document.title = card.question + ' · The Way';
    $('call').textContent = card.call + ' · ' + card.drawer;
    $('checked').textContent = 'CHECKED';
    $('question').textContent = card.question;
    $('subtitle').textContent = card.subtitle || '';
    renderFinding(card);
    var see = $('see');
    see.innerHTML = '';
    see.appendChild(document.createTextNode('SEE: the case file on the desk. The full card, with every objection and the responses, is in the repo: '));
    var a = el('a', null, card.card);
    a.href = card.cardUrl; a.target = '_blank'; a.rel = 'noopener';
    see.appendChild(a);
    if (card.thesis) {
      see.appendChild(document.createTextNode(' · IN THE THESIS: '));
      see.appendChild(thesisLink(card.thesis));
    }

    $('folderTab').textContent = 'CASE ' + card.call.replace('Q ', '') + ' · ' + card.drawer;
    $('qtext').textContent = card.question;
    var labels = card.boardLabels || {};
    $('labelFor').textContent = labels.for || 'FOR';
    $('labelAgainst').textContent = labels.against || 'AGAINST';
    $('labelOther').textContent = labels.other || 'THE OTHER STACK';

    var fors = card.sources.filter(function (s) { return s.side === 'for'; });
    var against = card.sources.filter(function (s) { return s.side === 'against'; });
    var other = card.sources.filter(function (s) { return s.side === 'other'; });
    renderPins('pinsFor', fors, '');
    renderPins('pinsAgainst', against, 'against');
    renderPins('pinsOther', other, '');
    $('labelOther').hidden = other.length === 0;

    var ol = $('oneLiners');
    ol.innerHTML = '';
    (card.oneLiners || []).slice(0, 3).forEach(function (t) {
      var li = el('li', null, t + ' ');
      var cb = el('button', 'copy-mini', 'copy');
      cb.type = 'button';
      cb.setAttribute('aria-label', 'Copy this line with a link to the card');
      cb.addEventListener('click', function () { copyText(t + ' · ' + permalink(card.slug), cb); });
      li.appendChild(cb);
      ol.appendChild(li);
    });
    var held = card.sources.filter(function (s) { return s.status === 'held'; }).length;
    $('count').textContent = fors.length + ' for · ' + against.length + ' against · ' + other.length + ' other stack · ' + held + ' of ' + card.sources.length + ' held in the repo';

    var dn = $('doNotSay');
    dn.innerHTML = '';
    (card.doNotSay || []).forEach(function (t) { dn.appendChild(el('li', null, t)); });
    $('donotWrap').hidden = !(card.doNotSay && card.doNotSay.length);

    var gd = $('goDeeper');
    gd.innerHTML = '';
    (card.goDeeper || []).forEach(function (g, i) {
      var li = el('li');
      var a2 = el('a', null, g.title);
      a2.href = '#/' + card.slug + '/read/' + i;
      li.appendChild(a2);
      li.appendChild(document.createTextNode(' · ' + researchKind(g.path)[2]));
      gd.appendChild(li);
    });

    var nx = $('next');
    nx.innerHTML = '';
    (card.next || []).forEach(function (slug) {
      var c = DATA.cards.filter(function (x) { return x.slug === slug; })[0];
      if (!c) return;
      var a3 = el('a', null, c.question);
      a3.href = '#/' + c.slug;
      nx.appendChild(a3);
    });

    var drawer = $('drawer');
    drawer.innerHTML = '';
    var groups = [];
    DATA.cards.forEach(function (c) {
      var g = groups.filter(function (x) { return x.label === c.drawer; })[0];
      if (!g) { g = { label: c.drawer, cards: [] }; groups.push(g); }
      g.cards.push(c);
    });
    groups.forEach(function (g) {
      var gl = el('li', 'drawer-group');
      gl.appendChild(el('span', 'drawer-group-label', g.label));
      drawer.appendChild(gl);
      g.cards.forEach(function (c) {
        var li = el('li');
        var a4 = el('a', c.slug === card.slug ? 'current' : '');
        a4.href = '#/' + c.slug;
        a4.appendChild(el('small', null, c.call));
        a4.appendChild(el('span', null, c.question));
        li.appendChild(a4);
        drawer.appendChild(li);
      });
    });

    renderRaised(card);
    $('nocard').hidden = true;
    requestAnimationFrame(function () { drawStrings(); setTimeout(drawStrings, 300); });
  }

  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function highlight(text, phrase) {
    if (!phrase) return document.createTextNode(text);
    var frag = document.createDocumentFragment();
    var re = new RegExp(escapeRe(phrase).replace(/'/g, "['’]"), 'i');
    var m = re.exec(text);
    if (!m) { frag.appendChild(document.createTextNode(text)); return frag; }
    frag.appendChild(document.createTextNode(text.slice(0, m.index)));
    frag.appendChild(el('mark', null, m[0]));
    frag.appendChild(document.createTextNode(text.slice(m.index + m[0].length)));
    return frag;
  }

  /* The finding, with its linked words: each opens the held sources behind it
     (findingLinks, resolved and checked by build.py). */
  /* Two switches: settings.sourceLinks (site/data/settings.json) turns the
     links off for everyone; the reader's own switch, remembered on their device,
     turns them off for them. */
  function linksAllowed() { return !DATA || !DATA.settings || DATA.settings.sourceLinks !== false; }
  function readerWantsLinks() {
    try { return localStorage.getItem('sourceLinks') !== 'off'; } catch (e) { return true; }
  }
  /* The switch sits in the top bar beside Look; hidden when the site has the
     links off. */
  function labelLinkSwitch() {
    var sw = $('linkSwitch'), on = readerWantsLinks();
    sw.hidden = !linksAllowed();
    sw.textContent = 'Source links: ' + (on ? 'On' : 'Off');
    sw.setAttribute('aria-pressed', on ? 'true' : 'false');
    sw.title = on ? 'Underlined words in a summary open the verse or text behind them. Click to turn them off.'
                  : 'Click to underline the words in a summary that open the verse or text behind them.';
  }
  function renderFinding(card) {
    var f = $('finding'), text = card.finding, pos = 0;
    f.innerHTML = '';
    if (!(linksAllowed() && readerWantsLinks())) { f.textContent = text; return; }
    (card.findingLinks || []).map(function (l) { return { at: text.indexOf(l.words), l: l }; })
      .filter(function (x) { return x.at >= 0; })
      .sort(function (a, b) { return a.at - b.at; })
      .forEach(function (x) {
        if (x.at < pos) return;
        f.appendChild(document.createTextNode(text.slice(pos, x.at)));
        // A link, not a button: buttons can't wrap mid-phrase on a phone.
        var b = el('a', 'finding-link', x.l.words);
        b.href = '#'; b.setAttribute('role', 'button');
        b.title = 'Read the source' + (x.l.src.length > 1 ? 's' : '');
        b.addEventListener('click', function (e) {
          e.preventDefault();
          openSources(x.l.src.map(function (i) { return card.sources[i]; }), 0);
        });
        f.appendChild(b);
        pos = x.at + x.l.words.length;
      });
    f.appendChild(document.createTextNode(text.slice(pos)));
  }

  /* Several sources behind one link: show them one at a time, with a pager. */
  function openSources(list, k) {
    openReader(list[k]);
    if (list.length < 2) return;
    var pg = el('div', 'reader-pager');
    var prev = el('button', 'copy', '← ' + (k > 0 ? (list[k - 1].title || list[k - 1].ref) : ''));
    prev.type = 'button'; prev.disabled = k === 0;
    prev.addEventListener('click', function () { openSources(list, k - 1); });
    var next = el('button', 'copy', (k < list.length - 1 ? (list[k + 1].title || list[k + 1].ref) : '') + ' →');
    next.type = 'button'; next.disabled = k === list.length - 1;
    next.addEventListener('click', function () { openSources(list, k + 1); });
    pg.appendChild(prev);
    pg.appendChild(el('span', null, (k + 1) + ' of ' + list.length));
    pg.appendChild(next);
    var st = $('readerStatus');
    st.insertBefore(pg, st.firstChild);
  }

  /* GO DEEPER files open here too: the build copies them into the site
     (research/<path>), and they are rendered from Markdown, labelled for what
     they are, with the repo one link away. #/<slug>/read/<n> opens one. */
  function researchKind(path) {
    if (/\/Incoming\//.test(path)) return ['HELD TEXT', 'The text itself, as the repo holds it.', 'the full text'];
    if (/^questions\//.test(path)) return ['THE FULL CARD', 'The complete card: every objection raised against it, and our response.', 'the full card'];
    return ['OUR RESEARCH · NOT A SOURCE', 'Our own write-up. Quote the sources it cites, not this page, and check them first.', 'our research'];
  }

  function slugify(t) { return t.toLowerCase().trim().replace(/[^\w\- ]/g, '').replace(/ /g, '-'); }

  function repoPath(base, rel) {
    var parts = base.split('/').slice(0, -1);
    rel.split('/').forEach(function (p) {
      if (p === '..') parts.pop(); else if (p && p !== '.') parts.push(p);
    });
    return parts.join('/');
  }

  function renderMarkdown(md, path) {
    md = md.replace(/^﻿/, '').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').replace(/^\s*# .*\r?\n/, '');
    var div = el('div', 'research');
    if (window.marked) div.innerHTML = window.marked.parse(md);
    else { div.textContent = md; div.style.whiteSpace = 'pre-wrap'; }
    div.querySelectorAll('h1, h2, h3, h4').forEach(function (h) { h.id = 'r-' + slugify(h.textContent); });
    div.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (h.charAt(0) === '#') {
        // A section of this same page: scroll the reader, don't change the address.
        a.addEventListener('click', function (e) {
          e.preventDefault();
          var want = decodeURIComponent(h.slice(1));
          var t = div.querySelector('#r-' + CSS.escape(want));
          if (!t) {
            // Forgive a heading reworded since the link was written ("--" vs "-").
            var loose = want.replace(/-+/g, '-');
            t = [].filter.call(div.querySelectorAll('[id^="r-"]'), function (x) { return x.id.slice(2).replace(/-+/g, '-') === loose; })[0];
          }
          if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        return;
      }
      if (!/^[a-z]+:/i.test(h)) a.href = DATA.repo + repoPath(path, h);
      a.target = '_blank'; a.rel = 'noopener';
    });
    return div;
  }

  var mdCache = {};
  function openResearch(card, i) {
    var g = card.goDeeper[i];
    var kind = researchKind(g.path);
    $('reader').classList.add('reader-wide');
    $('readerTier').textContent = 'GO DEEPER';
    $('readerTitle').textContent = g.title;
    var st = $('readerStatus');
    st.innerHTML = '';
    st.appendChild(el('span', 'lib-stamp ' + (kind[0] === 'OUR RESEARCH · NOT A SOURCE' ? 'lib-stamp-ours' : 'lib-stamp-held'), kind[0]));
    st.appendChild(el('span', null, kind[1]));
    $('readerNote').textContent = '';
    var body = $('readerBody');
    body.innerHTML = '';
    body.appendChild(el('div', 'plabel', 'Opening…'));
    var foot = $('readerFoot');
    foot.innerHTML = '';
    var a = el('a', null, 'Open it in the repo →');
    a.href = g.url; a.target = '_blank'; a.rel = 'noopener';
    foot.appendChild(a);
    foot.appendChild(el('div', null, g.path));
    $('readerBackdrop').hidden = false;
    $('reader').hidden = false;
    $('reader').scrollTop = 0;
    $('readerClose').focus();
    var got = mdCache[g.local] ? Promise.resolve(mdCache[g.local])
      : fetch(g.local).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); });
    got.then(function (md) {
      mdCache[g.local] = md;
      if ($('readerTitle').textContent !== g.title) return;  // the reader moved on
      body.innerHTML = '';
      body.appendChild(renderMarkdown(md, g.path));
    }).catch(function () {
      body.innerHTML = '';
      body.appendChild(el('div', 'plabel', 'Couldn’t open it here. The link below opens it in the repo.'));
    });
  }

  function openReader(src) {
    $('reader').classList.remove('reader-wide');
    $('readerTier').textContent = (src.tier || '').toUpperCase();
    $('readerTitle').textContent = src.title || src.ref;
    var st = $('readerStatus');
    st.innerHTML = '';
    st.appendChild(stampFor(src));
    if (src.edition) st.appendChild(el('span', null, src.edition));
    if (src.status === 'held' && src.passages && src.passages.length) st.appendChild(el('span', null, 'King James Version, public domain'));

    var body = $('readerBody');
    body.innerHTML = '';
    if (src.passages && src.passages.length) {
      src.passages.forEach(function (p) {
        var d = el('div', 'passage');
        d.appendChild(el('div', 'plabel', p.label + ' (KJV) · in context'));
        var addVerse = function (v, dim, hl) {
          var s = el('span', dim ? 'v dim' : 'v');
          s.appendChild(el('span', 'vn', v.n));
          s.appendChild(hl ? highlight(v.text, src.phrase) : document.createTextNode(v.text));
          d.appendChild(s);
        };
        (p.before || []).forEach(function (v) { addVerse(v, true, false); });
        p.verses.forEach(function (v) { addVerse(v, false, true); });
        (p.after || []).forEach(function (v) { addVerse(v, true, false); });
        body.appendChild(d);
      });
    } else if (src.snippet) {
      var sn = el('div', 'snippet');
      if (src.mark) {
        // build.py found the phrase and says where it sits in the excerpt.
        sn.appendChild(document.createTextNode(src.snippet.slice(0, src.mark[0])));
        sn.appendChild(el('mark', null, src.snippet.slice(src.mark[0], src.mark[1])));
        sn.appendChild(document.createTextNode(src.snippet.slice(src.mark[1])));
      } else sn.appendChild(highlight(src.snippet, src.phrase));
      body.appendChild(sn);
      body.appendChild(el('div', 'plabel', 'From the held file; the phrase above is what to grep for.'));
    } else {
      body.appendChild(el('div', 'plabel', 'Not in the collection yet. The words stay out of quotation marks until the text is held; the link below goes to a public-domain edition.'));
    }
    $('readerNote').textContent = src.note || '';
    var foot = $('readerFoot');
    foot.innerHTML = '';
    if (src.open || src.link) {
      var a = el('a', null, src.open ? 'Open the file in the repo →' : 'Open a public-domain edition →');
      a.href = src.open || src.link; a.target = '_blank'; a.rel = 'noopener';
      foot.appendChild(a);
    }
    if (src.phrase) {
      var g = el('div');
      g.appendChild(document.createTextNode('Cite the distinctive phrase, not the line number: '));
      g.appendChild(el('code', null, src.phrase));
      foot.appendChild(g);
    }
    var row = el('div', 'copy-row');
    var c1 = el('button', 'copy', 'copy citation');
    c1.type = 'button';
    c1.addEventListener('click', function () { copyText(citationLine(src), c1); });
    row.appendChild(c1);
    var c2 = el('button', 'copy', 'copy link to this source');
    c2.type = 'button';
    c2.addEventListener('click', function () { copyText(permalink(current.slug, current.sources.indexOf(src)), c2); });
    row.appendChild(c2);
    foot.appendChild(row);
    $('readerBackdrop').hidden = false;
    $('reader').hidden = false;
    $('readerClose').focus();
  }

  function closeReader() {
    $('reader').hidden = true; $('readerBackdrop').hidden = true;
    if (current && /^#\/[a-z0-9-]+\/(read\/)?\d+/.test(location.hash)) history.replaceState(null, '', '#/' + current.slug);
    if (/^#\/o\//.test(location.hash)) history.replaceState(null, '', current ? '#/' + current.slug : (onObjPage ? '#/objections' : '#/'));
  }

  function search(q) {
    if (!q.trim()) return [];
    return fuse.search(q, { limit: 5 }).map(function (r) { return { card: r.item, score: r.score }; });
  }

  /* The drawer matcher returns nothing at all for most freely typed questions
     — 14 cards at threshold 0.5. This one is only for "the nearest ones are
     below", so that list is never empty under the heading promising it. */
  function nearest(q) {
    var res = search(q);
    if (res.length) return res;
    res = fuseLoose.search(q, { limit: 4 }).map(function (r) { return { card: r.item, score: r.score }; });
    if (res.length) return res;
    return DATA.cards.slice(0, 4).map(function (c) { return { card: c, score: 1 }; });
  }

  /* The bar keeps the reader's own words; the card that matched is named in
     the hint instead of replacing what they typed. */
  var fromSearch = false;   // go() places the page itself; route() leaves it alone that once
  function go(card) {
    /* When the library panel is open the results are the point of the search;
       scrolling to the card would throw the reader straight past them. The
       card is open below either way. */
    if ($('libsearch').hidden) {
      $('hint').textContent = '';
      scrollToCard();
    } else {
      $('hint').textContent = 'Nearest card: ' + card.question + ' It is open below the library results.';
    }
    if (location.hash !== '#/' + card.slug) { fromSearch = true; location.hash = '#/' + card.slug; } else renderCard(card);
  }

  /* Setting location.hash renders the room on the next task, so the card has
     no box yet and scrollIntoView would be a silent no-op. Wait for it. */
  function scrollToCard() {
    var tries = 0;
    (function tick() {
      if (!$('room').hidden) { $('card').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      if (tries++ > 5) return;
      requestAnimationFrame(tick);
    })();
  }

  function noCard(q) {
    var res = nearest(q);
    $('nocard').hidden = false;
    $('cardCount').textContent = DATA.cards.length;
    var ul = $('nearest');
    ul.innerHTML = '';
    res.forEach(function (r) {
      var li = el('li');
      var a = el('a', null, r.card.question);
      a.href = '#/' + r.card.slug;
      li.appendChild(a);
      ul.appendChild(li);
    });
    $('requestLink').href = 'https://github.com/the-nazarene/way/issues/new?title=' + encodeURIComponent('Card request: ' + q) +
      '&body=' + encodeURIComponent('Someone asked the Reading Room:\n\n> ' + q + '\n\nNo card matched. If this deserves one, it goes on OPEN-RESEARCH.md.');
    $('hint').textContent = 'No card matched closely enough. Nearest cards are below.';
    /* Up to the search bar and the library results, never down to the footer. */
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // The whole-library search (site/search/): passages from the cards, the
  // texts we hold, our research and the talks, each in its own labelled
  // column, never a generated answer. The card drawer above works without it.
  var SEARCH_API = 'https://search.nazareneway.com/search';
  var libSeq = 0;

  function plain(md, n) {
    // Drop the section heading (shown above it already), timestamps, table rules and markup.
    var t = md.replace(/^#{1,3} .*\n?/, '').replace(/\*\*\[[0-9:]+\]\*\*/g, '').replace(/\|?[\s|:-]*-{3,}[\s|:-]*/g, ' ')
      .replace(/\s*\|\s*/g, ' \u00b7 ').replace(/[*_#>`]/g, '').replace(/\s+/g, ' ').replace(/^\u00b7 /, '').trim();
    return t.length > n ? t.slice(0, n).replace(/\s\S*$/, '') + '\u2026' : t;
  }

  function libItem(r, group) {
    var li = el('li');
    var a = el('a', 'lib-title', r.title);
    a.href = r.url;
    if (!/^#/.test(r.url) && r.url.indexOf(location.origin) !== 0) { a.target = '_blank'; a.rel = 'noopener'; }
    li.appendChild(a);
    var meta = group === 'talk' ? (r.speakers || r.header) : r.header;
    if (group === 'talk' && /&t=\d+/.test(r.url)) meta = '\u25b6 ' + meta;
    if (meta) li.appendChild(el('small', null, meta));
    li.appendChild(el('p', 'lib-text', plain(r.text || '', group === 'card' ? 160 : 260)));
    return li;
  }

  // Written answers (site/search/src/answer.js), for everyone. If the service
  // closes them (ANSWERS_PUBLIC "0"), only a tab opened with ?ask=<token> gets
  // them; the token is kept for the tab and taken out of the address bar so it
  // isn't shared by accident. A closed door just hides the box.
  var ANSWER_API = 'https://search.nazareneway.com/answer';
  var askToken = (function () {
    var m = /[?&]ask=([^&#]+)/.exec(location.search);
    try {
      if (m) {
        sessionStorage.setItem('way-ask', decodeURIComponent(m[1]));
        var rest = location.search.replace(/[?&]ask=[^&#]*/, '').replace(/^&/, '?');
        history.replaceState(null, '', location.pathname + rest + location.hash);
      }
      return sessionStorage.getItem('way-ask');
    } catch (e) { return m ? decodeURIComponent(m[1]) : null; }
  })();

  function external(a) { if (!/^#/.test(a.getAttribute('href') || '')) { a.target = '_blank'; a.rel = 'noopener'; } return a; }

  // Prose with [n] citations: each [n] links to the passage it names.
  function cited(text, passages) {
    var p = el('p', 'ans-prose');
    String(text || '').split(/(\[\d+\])/).forEach(function (part) {
      var m = /^\[(\d+)\]$/.exec(part);
      var src = m && passages.filter(function (x) { return x.n === Number(m[1]); })[0];
      if (!src) { p.appendChild(document.createTextNode(part)); return; }
      var a = el('a', 'ans-cite', '[' + m[1] + ']');
      a.href = src.url;
      a.title = src.title + ' · ' + src.header;
      p.appendChild(external(a));
    });
    return p;
  }

  // How hard the library holds the position the answer leads with (its
  // strength in POSITIONS.md).
  var STRENGTH = {
    strong: 'Strong case',
    leans: 'Leans this way, short of proof',
    open: 'Open question: the library’s best reading',
    commitment: 'A commitment the library holds, not a finding',
  };

  function labelled(label, text, passages) {
    var p = cited(text, passages);
    p.insertBefore(el('b', null, label + ' '), p.firstChild);
    return p;
  }

  // A verse pasted from the KJV, or an exact quotation from a held text.
  function quoted(item) {
    var bq = el('blockquote', 'ans-quote');
    bq.appendChild(el('p', null, item.text || item.quote));
    var a = el('a', null, item.ref ? item.ref + ' (KJV)' : item.title + ' · ' + item.header);
    a.href = item.url;
    var c = el('cite');
    c.appendChild(document.createTextNode('— '));
    c.appendChild(external(a));
    bq.appendChild(c);
    return bq;
  }

  // The tinted section: the question thought through the library's lens.
  // Each [L#] tag shows the lens point it applies when hovered or tapped.
  // A kept answer (res.id) offers Expand, which swaps in the longer version
  // from /answer/expand; the first reader to ask pays for it, the rest get it free.
  function lensProse(d, lens) {
    String(lens.text || '').split(/\n\s*\n/).forEach(function (para) {
      var p = el('p', 'ans-prose');
      para.split(/(\[L\d+\])/).forEach(function (part) {
        var m = /^\[(L\d+)\]$/.exec(part);
        var point = m && lens.points && lens.points[m[1]];
        if (!point) { if (!m) p.appendChild(document.createTextNode(part)); return; }
        var t = el('abbr', 'ans-lens-tag', m[1]);
        t.title = point;
        t.tabIndex = 0;
        p.appendChild(t);
      });
      d.appendChild(p);
    });
    (lens.verses || []).forEach(function (w) { d.appendChild(quoted(w)); });
  }

  /* With no short lens section (the passages answered it), the block is just
     the button: the reader can still ask for the library's reasoning. */
  function lensBlock(lens, label, id) {
    var d = el('div', 'ans-lens');
    d.appendChild(el('p', 'ans-label', label || 'The library’s method applied, not a settled position.'));
    var body = el('div');
    if (lens) lensProse(body, lens);
    d.appendChild(body);
    if (!id) return lens ? d : null;
    var b = el('button', 'ans-expand', lens ? 'Expand this section ↓' : 'Go deeper: the library’s reasoning ↓');
    b.type = 'button';
    b.addEventListener('click', function () {
      b.disabled = true;
      b.textContent = 'Writing the longer version…';
      fetch(ANSWER_API + '/expand', { method: 'POST', headers: askToken ? { 'Content-Type': 'application/json', 'X-Ask-Token': askToken } : { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: id }) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (res) {
          if (!res.lens) throw new Error(res.reason || 'none');
          body.innerHTML = '';
          lensProse(body, res.lens);
          b.remove();
        })
        .catch(function () { b.textContent = 'No longer version this time'; });
    });
    d.appendChild(b);
    return d;
  }

  function renderAnswer(box, q, res) {
    box.innerHTML = '';
    var a = res.answer;
    var ps = res.passages || [];
    if (res.card) {
      var cp = el('p', 'ans-card');
      cp.appendChild(el('b', null, 'The card for this: '));
      var ca = el('a', null, res.card.title);
      ca.href = res.card.url;
      cp.appendChild(ca);
      cp.appendChild(document.createTextNode(' (written and checked by a person)'));
      box.appendChild(cp);
    }
    if (!a) {
      box.appendChild(el('p', 'ans-label', 'No written answer this time'));
      box.appendChild(el('p', 'ans-prose', 'The passages the library found are below' + (res.reason ? ' (' + res.reason + ').' : '.')));
    } else if (a.answerable === false) {
      box.appendChild(el('p', 'ans-label', res.label || ''));
      box.appendChild(el('p', 'ans-short', 'The library doesn’t settle this yet.'));
      box.appendChild(cited(a.short_answer, ps));
      if (a.not_settled) box.appendChild(cited(a.not_settled, ps));
      if (a.background) {
        var bg = el('div', 'ans-background');
        bg.appendChild(el('p', 'ans-label', res.backgroundLabel || 'General background, not from our library.'));
        bg.appendChild(el('p', 'ans-prose', a.background));
        box.appendChild(bg);
      }
      if (a.lens) box.appendChild(lensBlock(a.lens, res.lensLabel, res.id));
      var ask = el('a', 'ans-ask', 'Ask for a card on this →');
      ask.href = 'https://github.com/the-nazarene/way/issues/new?title=' + encodeURIComponent('Card request: ' + q);
      box.appendChild(external(ask));
    } else {
      box.appendChild(el('p', 'ans-label', res.label || ''));
      box.appendChild(el('p', 'ans-short', a.short_answer));
      if (STRENGTH[res.strength]) {
        var st = el('p', 'ans-strength', STRENGTH[res.strength]);
        if (res.thesis && res.thesis.level) {
          st.appendChild(document.createTextNode(' · In the thesis: '));
          st.appendChild(thesisLink(res.thesis));
        }
        box.appendChild(st);
      }
      (a.jesus_words || []).forEach(function (w) { box.appendChild(quoted(w)); });
      // The library's case, then the other side at its best, then the
      // library's answer to it.
      if (a.library_view) box.appendChild(labelled('What the library finds:', a.library_view, ps));
      (a.supporting || []).forEach(function (w) { box.appendChild(quoted(w)); });
      if (a.mainstream) box.appendChild(labelled('The best case the other way:', a.mainstream, ps));
      if (a.against && (a.against.text || a.against.quote)) {
        if (!a.mainstream) box.appendChild(el('p', 'ans-prose')).appendChild(el('b', null, 'The best case the other way:'));
        box.appendChild(quoted(a.against));
        if (a.against.note) box.appendChild(cited(a.against.note, ps));
      } else if (a.against && a.against.note) {
        box.appendChild(a.mainstream ? cited(a.against.note, ps) : labelled('The best case the other way:', a.against.note, ps));
      }
      if (a.reply) box.appendChild(labelled('The library’s answer:', a.reply, ps));
      if (a.not_settled) box.appendChild(labelled('Where it stops:', a.not_settled, ps));
      if (a.lens || res.id) box.appendChild(lensBlock(a.lens, res.lensLabel, res.id));
    }
    if (res.talks && res.talks.length) {
      var tp = el('p', 'ans-talks');
      tp.appendChild(el('b', null, 'Hear it discussed (pointers, not proof): '));
      res.talks.forEach(function (t, i) {
        if (i) tp.appendChild(document.createTextNode(' · '));
        var ta = el('a', null, t.title);
        ta.href = t.url;
        tp.appendChild(external(ta));
      });
      box.appendChild(tp);
    }
  }

  function askLibrary(q, seq) {
    var box = $('libAnswer');
    box.hidden = false;
    box.innerHTML = '';
    var drafting = el('p', 'ans-label', 'Drafting an answer from the library');
    drafting.appendChild(el('span', 'lib-dots'));
    box.appendChild(drafting);
    fetch(ANSWER_API, { method: 'POST', headers: askToken ? { 'Content-Type': 'application/json', 'X-Ask-Token': askToken } : { 'Content-Type': 'application/json' }, body: JSON.stringify({ q: q }) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (res) { if (seq === libSeq) renderAnswer(box, q, res); })
      .catch(function () { if (seq === libSeq) box.hidden = true; });
  }

  function librarySearch(q) {
    var box = $('libsearch');
    var seq = ++libSeq;
    box.hidden = false;
    showBoards(q);
    askLibrary(q, seq);
    $('libStatus').textContent = '';
    $('libLoading').hidden = false;
    box.classList.add('is-loading');
    ['libCard', 'libSource', 'libResearch', 'libTalk'].forEach(function (id) { $(id).innerHTML = ''; });
    var done = function () { $('libLoading').hidden = true; box.classList.remove('is-loading'); };
    fetch(SEARCH_API + '?limit=5&q=' + encodeURIComponent(q))
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (res) {
        if (seq !== libSeq) return;
        done();
        ['card', 'source', 'research', 'talk'].forEach(function (g) { res[g] = res[g] || []; });
        var n = res.card.length + res.source.length + res.research.length + res.talk.length;
        $('libStatus').textContent = n ? '' : 'nothing close enough';
        res.card.slice(0, 3).forEach(function (r) { $('libCard').appendChild(libItem(r, 'card')); });
        res.source.forEach(function (r) { $('libSource').appendChild(libItem(r, 'source')); });
        res.research.forEach(function (r) { $('libResearch').appendChild(libItem(r, 'research')); });
        res.talk.forEach(function (r) { $('libTalk').appendChild(libItem(r, 'talk')); });
      })
      .catch(function () {
        if (seq === libSeq) { done(); $('libStatus').textContent = 'library search is unavailable right now'; }
      });
  }

  /* Prepared boards on the Desk that answer this question (a desk file's
     "asks"): every word of one phrasing must start a word of the question,
     so "jesus fish" brings up the board for "Did Jesus eat fishes?". */
  function matchBoards(q) {
    var words = q.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
    return (DATA.boards || []).filter(function (b) {
      return b.asks.some(function (a) {
        return a.toLowerCase().split(/\s+/).every(function (w) {
          return words.some(function (x) { return x.indexOf(w) === 0; });
        });
      });
    });
  }

  function showBoards(q) {
    var box = $('libBoard');
    var hits = matchBoards(q);
    box.innerHTML = '';
    box.hidden = !hits.length;
    hits.forEach(function (b) {
      var a = el('a', 'lib-board-link');
      a.href = 'canvas.html#desk=' + encodeURIComponent(b.slug);
      a.appendChild(el('span', 'ans-label', 'There is a board for this on the Desk'));
      a.appendChild(el('strong', 'lib-board-title', b.title));
      if (b.subtitle) a.appendChild(el('span', 'lib-board-sub', b.subtitle));
      a.appendChild(el('span', 'lib-board-go', 'OPEN THE BOARD \u2192'));
      box.appendChild(a);
    });
  }

  function submit(e) {
    e.preventDefault();
    var q = $('q').value;
    if (!q.trim()) { $('libsearch').hidden = true; location.hash = '#/'; return; }
    librarySearch(q);
    var res = search(q);
    if (res.length && res[0].score <= 0.55) go(res[0].card); else noCard(q);
  }

  // Home is a clean slate: the search, its results and any answer still
  // being drafted (libSeq) are put away.
  function clearSearch() {
    libSeq++;
    $('libsearch').hidden = true;
    $('libAnswer').hidden = true;
    $('libBoard').hidden = true;
    $('libLoading').hidden = true;
    $('q').value = '';
    $('hint').textContent = '';
  }

  function renderHome() {
    clearSearch();
    current = null;
    onObjPage = false;
    document.title = 'The Way \u00b7 What did Jesus actually teach?';
    $('objpage').hidden = true;
    $('home').hidden = false;
    $('room').hidden = true;
    $('nocard').hidden = true;
    $('homeCount').textContent = DATA.cards.length;
    var wrap = $('drawers');
    wrap.innerHTML = '';
    var cards = DATA.cards.slice().sort(function (x, y) {
      var ix = OBJ_ORDER.indexOf(x.drawer), iy = OBJ_ORDER.indexOf(y.drawer);
      return (ix < 0 ? 99 : ix) - (iy < 0 ? 99 : iy);
    });
    cards.forEach(function (c) {
      var a = el('a', 'qd-card');
      a.href = '#/' + c.slug;
      var top = el('span', 'qd-top');
      top.appendChild(el('span', 'qd-tab', c.drawer));
      top.appendChild(el('small', null, c.call));
      a.appendChild(top);
      a.appendChild(el('span', 'qd-q', c.question));
      wrap.appendChild(a);
    });
    renderObjTeaser();
    closeReader();
    window.scrollTo(0, 0);
  }

  var OBJ_ORDER = ['ATONEMENT \u00b7 SALVATION', 'THE BIBLE ITSELF', 'WHO JESUS WAS', 'THE KINGDOM \u00b7 THE TWO WAYS', 'SACRIFICE \u00b7 DIET', 'ORIGINS \u00b7 THE NAZARENES', 'PAUL \u00b7 THE SOURCES', 'JESUS AND THE LAW', 'THE RESURRECTION', 'THE END TIMES', 'JUDGMENT \u00b7 AFTERLIFE', 'METHOD \u00b7 HOW WE READ'];
  var STATUS_RANK = { OPEN: 0, THIN: 1, ANSWERED: 2, 'N/A': 3, PREPARED: 4 };

  function ostamp(status) {
    var cls = { ANSWERED: 'answered', PREPARED: 'prepared', THIN: 'thin', OPEN: 'open', 'N/A': 'na' }[status] || 'na';
    return el('span', 'ostamp ' + cls, status);
  }

  function renderObjTeaser() {
    var list = DATA.objections || [];
    $('objCount').textContent = list.length;
    $('objRaised').textContent = list.filter(function (o) { return o.kind === 'raised'; }).length;
    var tally = $('objTally');
    tally.innerHTML = '';
    ['ANSWERED', 'PREPARED', 'THIN', 'OPEN'].forEach(function (st) {
      var n = list.filter(function (o) { return o.status === st; }).length;
      if (!n) return;
      var t = el('span', 'obj-tally');
      t.appendChild(el('b', null, String(n)));
      t.appendChild(ostamp(st));
      tally.appendChild(t);
    });
  }

  function renderObjPage() {
    current = null;
    onObjPage = true;
    document.title = 'What they\u2019ll say \u00b7 The Way';
    $('home').hidden = true;
    $('room').hidden = true;
    $('nocard').hidden = true;
    $('objpage').hidden = false;
    renderObjectionCabinet();
    window.scrollTo(0, 0);
  }

  function renderObjectionCabinet() {
    var list = DATA.objections || [];
    $('objCount2').textContent = list.length;
    var wrap = $('objDrawers');
    wrap.innerHTML = '';
    var groups = [];
    list.forEach(function (o) {
      var g = groups.filter(function (x) { return x.label === o.cluster; })[0];
      if (!g) { g = { label: o.cluster, items: [] }; groups.push(g); }
      g.items.push(o);
    });
    groups.sort(function (a, b) { var ia = OBJ_ORDER.indexOf(a.label), ib = OBJ_ORDER.indexOf(b.label); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); });
    groups.forEach(function (g) {
      g.items.sort(function (a, b) { return (STATUS_RANK[a.status] || 9) - (STATUS_RANK[b.status] || 9); });
      var d = el('div', 'drawer-unit');
      d.appendChild(el('div', 'drawer-plate', g.label));
      var inner = el('div', 'drawer-inner');
      g.items.forEach(function (o) {
        var a = el('a', 'drawer-card obj-card' + (o.kind === 'raised' ? ' raised-card' : ''));
        a.href = '#/o/' + o.id;
        var top = el('div', 'obj-top');
        top.appendChild(el('small', null, o.kind === 'raised' ? o.who : 'prepared on the card'));
        top.appendChild(ostamp(o.status));
        a.appendChild(top);
        a.appendChild(el('span', null, o.objection));
        inner.appendChild(a);
      });
      d.appendChild(inner);
      wrap.appendChild(d);
    });
  }

  function openObjection(o) {
    $('reader').classList.remove('reader-wide');
    var card = o.card ? DATA.cards.filter(function (c) { return c.slug === o.card; })[0] : null;
    $('readerTier').textContent = (o.kind === 'raised' ? 'RAISED BY ' + o.who : 'PREPARED \u00b7 ' + (card ? card.question : '')).toUpperCase();
    $('readerTitle').textContent = '\u201c' + o.objection + '\u201d';
    var st = $('readerStatus');
    st.innerHTML = '';
    st.appendChild(ostamp(o.status));
    if (o.heading && card) st.appendChild(el('span', null, 'card heading: \u201c' + o.heading + '\u201d'));
    var body = $('readerBody');
    body.innerHTML = '';
    body.appendChild(el('div', 'plabel', o.status === 'OPEN' ? 'WHERE IT STANDS' : 'OUR ANSWER, IN SHORT'));
    body.appendChild(el('div', 'obj-answer', o.answer || ''));
    if (o.briefText) {
      var b = el('div', 'obj-brief');
      b.appendChild(el('div', 'plabel', 'THE BRIEF \u00b7 ' + o.brief + ' \u00b7 ' + o.briefText.title));
      b.appendChild(el('div', null, o.briefText.text));
      body.appendChild(b);
    }
    if (o.pointers && o.pointers.length) {
      var pl = el('div', 'obj-pointers');
      pl.appendChild(el('div', 'plabel', 'WHERE IT CAME UP \u00b7 pointers, not proof'));
      o.pointers.forEach(function (pt) {
        var row = el('div', 'obj-pointer');
        row.appendChild(el('code', null, pt.label || pt.key));
        row.appendChild(document.createTextNode(' \u201c' + pt.phrase + '\u201d '));
        if (pt.video) { var v = el('a', null, 'watch at that moment \u2192'); v.href = pt.video; v.target = '_blank'; v.rel = 'noopener'; row.appendChild(v); }
        if (pt.open) { row.appendChild(document.createTextNode(' \u00b7 ')); var t = el('a', null, 'transcript'); t.href = pt.open; t.target = '_blank'; t.rel = 'noopener'; row.appendChild(t); }
        pl.appendChild(row);
      });
      body.appendChild(pl);
    }
    $('readerNote').textContent = '';
    var foot = $('readerFoot');
    foot.innerHTML = '';
    if (card) {
      var a = el('a', null, 'Open the card: ' + card.question + ' \u2192');
      a.href = '#/' + card.slug + (o.sourceIndex != null ? '/' + o.sourceIndex : '');
      foot.appendChild(a);
    }
    var bank = el('a', null, 'The objections bank in the repo (questions/OBJECTIONS.md) \u2192');
    bank.href = DATA.repo + 'questions/OBJECTIONS.md'; bank.target = '_blank'; bank.rel = 'noopener';
    foot.appendChild(bank);
    var row2 = el('div', 'copy-row');
    var c2 = el('button', 'copy', 'copy link to this objection');
    c2.type = 'button';
    c2.addEventListener('click', function () { copyText(location.origin + location.pathname + '#/o/' + o.id, c2); });
    row2.appendChild(c2);
    foot.appendChild(row2);
    $('readerBackdrop').hidden = false;
    $('reader').hidden = false;
    $('readerClose').focus();
  }

  function renderRaised(card) {
    var ul = $('raised');
    ul.innerHTML = '';
    var items = (DATA.objections || []).filter(function (o) { return o.kind === 'raised' && o.card === card.slug; });
    $('raisedWrap').hidden = items.length === 0;
    items.forEach(function (o) {
      var li = el('li');
      var a = el('a', null, '\u201c' + o.objection + '\u201d');
      a.href = '#/o/' + o.id;
      li.appendChild(a);
      li.appendChild(document.createTextNode(' \u2014 ' + o.who + (o.pointers && o.pointers[0] && o.pointers[0].label ? ', ' + o.pointers[0].label : '') + ' '));
      li.appendChild(ostamp(o.status));
      ul.appendChild(li);
    });
  }

  function route() {
    var viaSearch = fromSearch;
    fromSearch = false;
    var m = /^#\/([a-z0-9-]+)(?:\/(\d+))?/.exec(location.hash);
    var card = m ? DATA.cards.filter(function (c) { return c.slug === m[1]; })[0] : null;
    var om = /^#\/o\/([A-Za-z0-9_-]+)/.exec(location.hash);
    if (om) {
      var o = (DATA.objections || []).filter(function (x) { return x.id === om[1]; })[0];
      if (current || onObjPage) { /* stay on the card or the cabinet if we came from one */ } else { renderObjPage(); }
      if (o) openObjection(o); else renderHome();
      return;
    }
    if (location.hash === '#/objections') { closeReader(); if (!onObjPage) renderObjPage(); return; }
    if (!card) { renderHome(); return; }
    onObjPage = false;
    $('objpage').hidden = true;
    $('home').hidden = true;
    $('room').hidden = false;
    if (!current || current.slug !== card.slug) {
      renderCard(card);
      /* A card pulled from the drawer opens at its top. The drawer sits a long
         way down the front page, and the page would otherwise keep that place:
         on a phone, the middle or the end of the card. */
      if (!viaSearch) window.scrollTo(0, 0);
    }
    var rd = /^#\/[a-z0-9-]+\/read\/(\d+)/.exec(location.hash);
    if (rd && card.goDeeper && card.goDeeper[+rd[1]]) openResearch(card, +rd[1]);
    else if (m[2] && card.sources[+m[2]]) openReader(card.sources[+m[2]]); else closeReader();
  }

  fetch('data.json').then(function (r) { return r.json(); }).then(function (d) {
    DATA = d;
    labelLinkSwitch();
    $('linkSwitch').addEventListener('click', function () {
      try { localStorage.setItem('sourceLinks', readerWantsLinks() ? 'off' : 'on'); } catch (e) {}
      labelLinkSwitch();
      if (current) renderFinding(current);
    });
    var SEARCH_KEYS = [
      { name: 'question', weight: 0.5 },
      { name: 'aliases', weight: 0.3 },
      { name: 'oneLiners', weight: 0.1 },
      { name: 'sources.title', weight: 0.05 },
      { name: 'sources.ref', weight: 0.05 }
    ];
    fuse = new Fuse(d.cards, {
      keys: SEARCH_KEYS,
      threshold: 0.5, ignoreLocation: true, includeScore: true, minMatchCharLength: 3
    });
    fuseLoose = new Fuse(d.cards, {
      keys: SEARCH_KEYS,
      threshold: 0.85, ignoreLocation: true, includeScore: true, minMatchCharLength: 3
    });
    $('drawerLabel').textContent = 'THE HARD QUESTIONS · ' + d.cards.length + ' CARDS';
    $('search').addEventListener('submit', submit);
    $('readerClose').addEventListener('click', closeReader);
    $('readerBackdrop').addEventListener('click', closeReader);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('reader').hidden) closeReader(); });
    var pullBtn = document.querySelector('.welcome-btn');
    if (pullBtn) pullBtn.addEventListener('click', function (e) { e.preventDefault(); $('drawer-cabinet').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    /* The logo goes home even when the address is already home (after a
       search with no card), where setting the hash would change nothing. */
    var brand = document.querySelector('.brand');
    if (brand) brand.addEventListener('click', function (e) {
      if (location.hash && location.hash !== '#/') return;
      e.preventDefault();
      renderHome();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    window.addEventListener('hashchange', route);
    window.addEventListener('resize', drawStrings);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawStrings);
    route();
  }).catch(function (err) {
    $('finding').textContent = 'The card data failed to load. ' + err;
  });
})();
