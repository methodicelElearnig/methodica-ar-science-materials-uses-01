/* ═══════════════════ verify-metadata - methodica-ar-science-materials-uses-01 ═══════════════════
   NOT DEPLOYED. The catalogue contract and the code's map onto it, per component (each page booted
   through harness.js so QUESTIONS and the script.js maps are the real ones):
     - ids: metadata id = XAPI_ID_PREFIX + slug + '/', learningUnitId = XAPI_UNIT_ID = the unit file's
       id, every item id = component id + slug-NNN/, every questionId = item id + qN;
     - SCREEN_TO_SUBCONTENT has exactly the component's screens; every catalogue item has a screen;
     - XAPI_QMAP + XAPI_STMT_MAP + XAPI_LN_QKEY: every catalogue question mapped exactly once, every
       mapped screen an engine question (on its screen or embedded in one of the component's),
       XAPI_EVAL_ITEMS = the items that ask a question;
     - the answer shapes the response layer relies on (it sends INDEXES into the catalogue):
         choice      a single / multi question's options (or a hotspot question's XAPI_CHOICE_IDS) in
                     the catalogue's answers order, or a one-blank dropdown whose pool IS answers;
                     the key = correctAnswers;
         true-false  one statement row per catalogue question; the row's key = correctAnswers;
         sequencing  the drag tokens ARE answers; the slots' key order = correctAnswers;
         matching    06's line board: the properties (data-i) = answers.source, the tests in
                     XAPI_LN_TARGETS order = answers.target; MU_LN_KEY = correctAnswers;
     - the right answer of every question, built from the CODE's key, equals Kata's pattern
       (kata-patterns.json).
   Differences in wording between the screen and the catalogue are printed as NOTES, not failures.
   Written for this unit on methodica-science-temp-volume-01/_test/verify-metadata.js.
     NODE_PATH=%LOCALAPPDATA%/lomda-test-tf/node_modules node _test/verify-metadata.js */
'use strict';
const H = require('./harness');
const fs = require('fs');
const path = require('path');
const R = H.makeReporter('verify-metadata');
const KATA = JSON.parse(fs.readFileSync(path.join(__dirname, 'kata-patterns.json'), 'utf8'));
const notes = [];
const norm = s => String(s == null ? '' : s).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
  .replace(/[״]/g, '"').replace(/[׳]/g, "'").replace(/\s+/g, ' ').trim();
const SEP = '[,]';

(async () => {
  const unit = H.unitMetadata();
  for (const c of H.COMPONENTS) {
    const tag = c;
    const m = H.metadata(c);
    const p = H.boot(c);
    await p.ready;
    const prefix = p.val('XAPI_ID_PREFIX'), slug = H.PART_DIR(c);
    R.eq(tag, 'metadata id', m.id, prefix + slug + '/');
    R.eq(tag, 'XAPI_COMP_ID = metadata id', p.val('XAPI_COMP_ID'), m.id);
    R.eq(tag, 'learningUnitId = unit id = XAPI_UNIT_ID', [m.learningUnitId, unit.id], [p.val('window.XAPI_UNIT_ID'), p.val('window.XAPI_UNIT_ID')]);
    R.eq(tag, 'window.METADATA is this file', p.val('window.METADATA && window.METADATA.id'), m.id);
    const items = {};
    m.subContent.forEach((it, i) => {
      const suf = String(i + 1).padStart(3, '0');
      R.eq(tag, 'item ' + suf + ' id', it.id, m.id + slug + '-' + suf + '/');
      items[suf] = it;
      (it.questions || []).forEach((q, j) => R.eq(tag, suf + ' question ' + (j + 1) + ' id', q.questionId, it.id + 'q' + (j + 1)));
    });
    /* screens */
    const [a, b] = H.RANGE[c];
    const map = p.json('SCREEN_TO_SUBCONTENT');
    const built = p.json('[].map.call(document.querySelectorAll(".screen[data-screen]"), function (s) { return Number(s.dataset.screen); }).filter(function (n) { return inPart(n); }).sort(function (x, y) { return x - y; })');
    R.eq(tag, 'SCREEN_TO_SUBCONTENT keys = the built screens', Object.keys(map).map(Number).sort((x, y) => x - y), built);
    R.eq(tag, 'built screens = the range', built, Array.from({ length: b - a + 1 }, (_, i) => a + i));
    Object.values(map).forEach(e => R.ok(tag, 'mapped item exists: ' + JSON.stringify(e), !e || !!items[e[0]]));
    Object.keys(items).forEach(s => R.ok(tag, 'item ' + s + ' has a screen', Object.values(map).some(e => e && e[0] === s)));
    /* questions: [catalogue key, the engine screen or 'L41', the statement row or null] */
    const qmap = p.json('XAPI_QMAP') || {}, sm = p.json('typeof XAPI_STMT_MAP === "undefined" ? {} : XAPI_STMT_MAP');
    const ln = p.json('typeof XAPI_LN_QKEY === "undefined" ? null : XAPI_LN_QKEY');
    const entries = [];
    Object.keys(qmap).forEach(n => entries.push([qmap[n][0] + '/' + qmap[n][1], Number(n), null]));
    Object.keys(sm).forEach(n => sm[n].forEach((e, row) => entries.push([e[0] + '/' + e[1], Number(n), row])));
    if (ln) entries.push([ln[0] + '/' + ln[1], 'L41', null]);
    const catQ = [];
    Object.keys(items).forEach(s => (items[s].questions || []).forEach((q, j) => catQ.push(s + '/q' + (j + 1))));
    R.eq(tag, 'every catalogue question mapped exactly once', entries.map(e => e[0]).sort(), catQ.slice().sort());
    R.eq(tag, 'XAPI_EVAL_ITEMS = the items with questions', Object.keys(p.json('XAPI_EVAL_ITEMS')).sort(), Object.keys(items).filter(s => (items[s].questions || []).length).sort());
    for (const [key, n, row] of entries) {
      const [it, qk] = key.split('/'), kq = items[it].questions[Number(qk.slice(1)) - 1];
      let right = null;
      if (n === 'L41') {
        R.eq(tag, key + ' the lines are a catalogue matching', kq.questionType, 'matching');
        const src = p.json('[].map.call(document.querySelectorAll("#ln41 .mu-li"), function (b) { return [b.dataset.i, b.textContent]; })');
        const tgts = p.json('XAPI_LN_TARGETS'), keyT = p.json('MU_LN_KEY');
        const tText = t => p.val('(function(){ var b = document.querySelector("#ln41 .mu-lt[data-t=\\"' + t + '\\"]"); return b ? b.textContent : null; })()');
        R.eq(tag, key + ' properties (data-i order) = answers.source', src.map(x => norm(x[1])), kq.answers.source.map(norm));
        R.eq(tag, key + ' tests in XAPI_LN_TARGETS order = answers.target', tgts.map(t => norm(tText(t))), kq.answers.target.map(norm));
        const pairs = keyT.map((t, i) => ({ source: kq.answers.source[i], target: kq.answers.target[tgts.indexOf(t)] }));
        R.eq(tag, key + ' MU_LN_KEY = correctAnswers', pairs, kq.correctAnswers);
        right = pairs.map(x => x.source + '[.]' + x.target).join(SEP);
        R.eq(tag, key + ' the code\'s right answer = Kata pattern', right, KATA[c + '-' + key]);
        continue;
      }
      const q = p.json('QUESTIONS.find(function (x) { return x.screen === ' + n + '; })');
      R.ok(tag, n + ' is a built engine question', !!q && p.val('!!document.getElementById("q' + n + '")'));
      if (!q) continue;
      const host = q.embedIn !== undefined ? q.embedIn : q.screen;
      R.ok(tag, n + ' asked on a screen of this component', host >= a && host <= b, 'host ' + host);
      R.eq(tag, n + ' its screen -> item agrees with SCREEN_TO_SUBCONTENT', map[host] && map[host][0], it);
      if (kq.questionType === 'choice') {
        if (q.type === 'dropdown') {
          R.eq(tag, n + ' one blank', q.blanks.length, 1);
          R.eq(tag, n + ' pool = answers', q.blanks[0].pool.map(norm), kq.answers.map(norm));
          R.eq(tag, n + ' key = correctAnswers', [q.blanks[0].correct], kq.correctAnswers);
          right = q.blanks[0].correct;
        } else {
          R.ok(tag, n + ' choice on a single / multi question', q.type === 'single' || q.type === 'multi', q.type);
          const ids = (q.options && q.options.length) ? q.options.map(o => o.id) : (p.json('XAPI_CHOICE_IDS[' + n + ']') || []);
          R.eq(tag, n + ' option count = answers', ids.length, kq.answers.length);
          /* every plain-text option of this unit IS its catalogue answer, so a difference is a failure (it
             is what shows two questions swapped in the map when their keys share a letter) */
          (q.options || []).forEach((o, i) => R.eq(tag, n + ' option ' + o.id + ' = answers[' + i + ']', norm(o.text || o.label || o.html), norm(kq.answers[i])));
          if (!(q.options && q.options.length)) {
            /* a hotspot question: every id is drawn, its label names the catalogue answer */
            ids.forEach((id, i) => {
              const aria = p.val('(function(){ var o = document.querySelector("#q' + n + ' .scq-opt[data-id=\\"' + id + '\\"]"); return o ? o.getAttribute("aria-label") : null; })()');
              R.ok(tag, n + ' hotspot ' + id + ' is drawn', aria != null);
              if (aria != null && !norm(aria).includes(norm(kq.answers[i]))) notes.push(`${c} s${n} hotspot ${id}: "${aria}" / catalogue "${kq.answers[i]}"`);
            });
          }
          const keyIds = q.type === 'multi' ? q.correctSet : [q.correct];
          const keyTexts = ids.map((id, i) => keyIds.includes(id) ? kq.answers[i] : null).filter(Boolean);
          R.eq(tag, n + ' key = correctAnswers', keyTexts, kq.correctAnswers);
          right = keyTexts.join(SEP);
        }
      } else if (kq.questionType === 'true-false') {
        R.eq(tag, key + ' true-false on a statement question', q.type, 'statement');
        const st = q.statements[row];
        R.ok(tag, key + ' row ' + row + ' exists', !!st);
        if (!st) continue;
        const b = st.correct === 'true' || st.correct === 'yes';
        R.eq(tag, key + ' row key = correctAnswers', [String(b)], kq.correctAnswers.map(String));
        if (st.text && norm(st.text) !== norm(kq.questionText).slice(-norm(st.text).length)) notes.push(`${c} ${key} row ${row}: "${norm(st.text).slice(0, 70)}"`);
        right = String(b);
      } else if (kq.questionType === 'sequencing') {
        R.eq(tag, key + ' sequencing on a drag question', q.type, 'dnd');
        R.eq(tag, key + ' tokens = answers', q.tokens.map(t => norm(typeof t === 'object' ? (t.html || t.text) : t)), kq.answers.map(norm));
        const order = q.zones.map(z => kq.answers[z.correct]);
        R.eq(tag, key + ' slot key order = correctAnswers', order, kq.correctAnswers);
        right = order.join(SEP);
      } else R.ok(tag, key + ' known question type', false, kq.questionType);
      R.eq(tag, key + ' the code\'s right answer = Kata pattern', right, KATA[c + '-' + key]);
    }
    /* a transition screen that says "שאלה אחת, N סעיפים" promises the sections of the item it opens (MOE QA, Nimrod
       30.11: 03 s14 said 3, the question has 2) */
    for (const n of built) {
      const t = p.val('(function(){ var h = document.querySelector(".screen[data-screen=\\"' + n + '\\"] .ts-title"); return h ? h.textContent : ""; })()');
      const m = String(t || '').match(/שאלה אחת,\s*(\d+)\s*סעיפים/);
      if (!m || !map[n] || !items[map[n][0]]) continue;
      /* a section = one question block on the item's screens (an embedded question or the line board); 02's
         section ג is one block with two true-false rows = two catalogue questions */
      const it2 = map[n][0];
      const scr = built.filter(k => map[k] && map[k][0] === it2);
      const blocks = p.val('(function(){ var n = 0; ' + JSON.stringify(scr) + '.forEach(function (k) { n += document.querySelectorAll(\'.screen[data-screen="\' + k + \'"] [data-embed-q], .screen[data-screen="\' + k + \'"] [data-ss-q]\').length; }); return n; })()');
      R.eq(tag, 's' + n + ' "' + m[0] + '" = the question blocks of item ' + it2, Number(m[1]), blocks);
    }
    R.eq(tag, 'no console error', p.errors, []);
    p.close();
  }
  if (notes.length) { console.log('\nNOTES (screen wording vs catalogue; the response is built from the catalogue by index):'); notes.forEach(n => console.log('  ' + n)); }
  R.done();
})();
