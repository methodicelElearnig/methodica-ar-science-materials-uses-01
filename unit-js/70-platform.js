'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-science-materials-uses-01 - platform glue: xAPI reporting (+ resume seams) on the 720-core engine.

   The platform files (10-identity / 20-xapi / 40-resume / 50-loader / 90-boot) are
   methodica-science-character-materials-02's (2026-11-29; live since 16.11, the same files
   methodica-science-temp-volume-01 runs), the same engine family. This file is the unit's own glue,
   written on character-materials-02's 70-platform.js (embedded engine questions, drag) and
   temp-volume-01's (this unit's Retry gate: quiz-engine.js quizSetCheck / st.lastWrongSig). Re-derived
   for this unit:
     - every graded question but one is an ENGINE question (QUESTIONS), most of them EMBEDDED in a
       scroll screen (`embedIn: <host>`, a pseudo screen 1019… outside every part range), reported
       through XAPI_QMAP by its own screen number;
     - a hotspot question (01 s6-s8: options drawn in the chart, `options: []`) names its option ids
       in XAPI_CHOICE_IDS, in the catalogue's answers order;
     - a STATEMENT question is Kata `true-false`, ONE Kata question PER ROW (XAPI_STMT_MAP: 02's
       1021 = q3 + q4); a row's value is the pill's (true / false, or yes / no = true / false);
     - a DROPDOWN question is a Kata `choice` here (one blank; 1022, 1043, 1049): the index of the
       value in the blank's pool, which is the catalogue's answers order;
     - the DRAG question (03 1029) is Kata `sequencing`: the token index in each slot, slot order;
     - 06's line matching (unit.js muLn, not an engine question) is Kata `matching`, reported from
       muLnCheck through onLineAnswered (XAPI_LN_TARGETS = the catalogue's target order).

   Definition-only. Seams it reads (each component's script.js):
     PART_CONFIG, SCREEN_TO_SUBCONTENT, XAPI_QMAP, XAPI_STMT_MAP, XAPI_CHOICE_IDS, XAPI_LN_TARGETS,
     XAPI_EVAL_ITEMS, PART_PASS, XAPI_PART_PASS, XAPI_STOP (03)
   Seams it provides: partExit, partResult, stopBlocks, endComponentAtStop, stopButton,
     lastScreenButton, capturePartPayload, applyResumeVars, applyResumeDom, restoreScreenUI,
     repaintScreen, applyExecutionState, onQuizAnswered, onQuizCommitted, onQuizHint,
     onLineAnswered, onUnitState, initQuizFieldSaves, onCustomState, partBoot.
   Design: Documentation/reporting-and-resume/ADDING-REPORTING-AND-RESUME.md; unit notes in
   docs-and-tools/REPORTING-RESUME.md.
   ═══════════════════════════════════════════════════════════════════ */

var PART_FIRST = (window.PART_CONFIG && typeof window.PART_CONFIG.start === 'number') ? window.PART_CONFIG.start : 0;
var PART_LAST  = (window.PART_CONFIG && typeof window.PART_CONFIG.end === 'number') ? window.PART_CONFIG.end : TOTAL_SCREENS - 1;
var PART_PREV  = (window.PART_CONFIG && window.PART_CONFIG.prev) || null;

/* The screen whose forward click ends the component: in this unit always the last one. */
function partEndScreen() { return (typeof PART_END_SCREEN === 'number') ? PART_END_SCREEN : PART_LAST; }

/* No field ids to watch - initQuizFieldSaves() covers picking instead (40-resume.js O-2 hook). */
var RESUME_INPUT_IDS = [];
var RESUME_TEXT_IDS  = [];

function _pq(n) { return QUESTIONS.find(function (x) { return x.screen === n; }) || null; }
/* An ENGINE question: a QUESTIONS entry whose markup was built (on its own screen, or embedded). */
function _eq(n) { var q = _pq(n); return (q && !q.custom && document.getElementById('q' + n)) ? q : null; }
/* A question of THIS component: on one of its screens, or embedded in one. */
function _inPartQ(q) { return inPart(q.screen) || (q.embedIn !== undefined && inPart(q.embedIn)); }
function _partQuestions() { return QUESTIONS.filter(function (q) { return _inPartQ(q) && quizState[q.screen]; }); }
function _qmap(n) { return (typeof XAPI_QMAP !== 'undefined' && XAPI_QMAP[n]) || null; }
function _stmtMap(n) { return (typeof XAPI_STMT_MAP !== 'undefined' && XAPI_STMT_MAP[n]) || null; }

/* Every '<item>/<qKey>' this component answers; with scoredOnly, only the graded items' questions. */
function _partQKeys(scoredOnly) {
  var out = [];
  var add = function (item, qKey) {
    if (scoredOnly && !_xapiIsEval(item)) return;
    var key = item + '/' + qKey;
    if (out.indexOf(key) === -1) out.push(key);
  };
  var map = (typeof XAPI_QMAP !== 'undefined') ? XAPI_QMAP : {};
  Object.keys(map).forEach(function (s) { add(map[s][0], map[s][1]); });
  var sm = (typeof XAPI_STMT_MAP !== 'undefined') ? XAPI_STMT_MAP : {};
  Object.keys(sm).forEach(function (s) { sm[s].forEach(function (m) { add(m[0], m[1]); }); });
  if (typeof XAPI_LN_QKEY !== 'undefined' && XAPI_LN_QKEY) add(XAPI_LN_QKEY[0], XAPI_LN_QKEY[1]);
  return out;
}

/* ═══════════════════ Reporting call sites ═══════════════════ */

/* The option ids of a choice question, in the catalogue's answers order: the question's own
   options, or (a hotspot question, options drawn in its chart) XAPI_CHOICE_IDS. */
function _optIds(q) {
  if (q.options && q.options.length) return q.options.map(function (o) { return o.id; });
  return (typeof XAPI_CHOICE_IDS !== 'undefined' && XAPI_CHOICE_IDS[q.screen]) || [];
}
function _optIndex(q, id) { return _optIds(q).indexOf(id); }

/* The typed spec xapiResponse() takes (20-xapi.js) - never a string joined here. A choice is an
   INDEX into the catalogue's answers (option, pool and token orders are the catalogue's, asserted by
   _test/verify-metadata.js). The catalogue's questionType decides which shape is read. */
function quizAnswerSpec(q, st) {
  try {
    if (q.type === 'single') return { choices: st.selected ? [_optIndex(q, st.selected)] : [] };
    if (q.type === 'multi') return { choices: (st.selectedSet || []).map(function (id) { return _optIndex(q, id); }) };
    if (q.type === 'dropdown') {
      var vals = st.selectedSet || [];
      return { choices: vals[0] ? [q.blanks[0].pool.indexOf(vals[0])] : [] };
    }
    if (q.type === 'dnd') {
      var drops = st.drops || {};
      return { order: q.zones.map(function (_, i) { return drops[i]; })
                              .filter(function (t) { return typeof t === 'number'; }) };
    }
    return { text: JSON.stringify(st.selectedSet || st.selected || '') };
  } catch (e) { console.error('[xAPI] answer spec', q && q.screen, e); return { text: '' }; }
}

/* A statement row's pill value as the boolean Kata reads (yes / no pills = true / false). */
function _stmtBool(v) { return v === 'true' || v === 'yes'; }

/* quizCheck(), after the verdict and BEFORE any marking, on every submit. isLast = correct ||
   attempts exhausted; the Retry gate makes attempt 2 a real second attempt. A statement question
   reports one Kata true-false per row (each row its own verdict); a question without a map entry
   reports nothing. */
function onQuizAnswered(screen, q, st, correct) {
  var isLast = correct || st.attempts >= q.maxAttempts;
  var sm = _stmtMap(screen);
  if (sm && q.type === 'statement') {
    var vals = st.selectedSet || [];
    sm.forEach(function (m, i) {
      var row = q.statements[i];
      if (!row) return;
      xapiAnswered(m[0], m[1], vals[i] === row.correct, isLast, { value: _stmtBool(vals[i]) });
    });
    return;
  }
  var m = _qmap(screen);
  if (!m) return;
  xapiAnswered(m[0], m[1], correct, isLast, quizAnswerSpec(q, st));
}
/* quizCheck()'s tail, after the last commitment on every path (§8.3, D-13). */
function onQuizCommitted(screen) { flushResumeSave(); }
/* quizOpenHint(), after its done-guard: reported once per question (the hints ledger). A statement
   question's hint belongs to its first row's question. */
function onQuizHint(screen) {
  var m = _qmap(screen) || (_stmtMap(screen) || [])[0];
  if (m) xapiRequestedHint(m[0], m[1]);
}

/* 06 s24's line matching (unit.js muLnCheck), on its one check, before any marking: the pairs the
   learner joined - source = the property's index (data-i, the catalogue's source order), target =
   its test's index in XAPI_LN_TARGETS (the catalogue's target order). */
function onLineAnswered(map, correct, isLast) {
  if (typeof XAPI_LN_QKEY === 'undefined' || !XAPI_LN_QKEY) return;
  var pairs = [];
  Object.keys(map || {}).forEach(function (i) {
    var t = XAPI_LN_TARGETS.indexOf(map[i]);
    if (t !== -1) pairs.push({ source: Number(i), target: t });
  });
  xapiAnswered(XAPI_LN_QKEY[0], XAPI_LN_QKEY[1], !!correct, !!isLast, { pairs: pairs });
  /* the save follows from muLnCheck's tail (onUnitState), after the verdict is committed */
}

/* An explicit result for every graded item's 'completed' (xapiItemResult, 20-xapi.js), from
   XAPI_Q_RESULTS: success = all its questions right, scaled = right / count - except an item that
   IS its component's whole promised set (02, 06 and 07: one item, PART_PASS "3 of 4"), whose result
   is the gate's, the same as the component's (MOE Monday 13741454461 / 13741410809, 22.12.26;
   the rule of proportion-01 and materials-climate-01). */
function _itemIsPartSet(item) {
  var pass = (typeof PART_PASS !== 'undefined') ? PART_PASS : null;
  if (!pass || !pass.sets) return false;
  var setKeys = [].concat.apply([], pass.sets);
  var own = _partQKeys(true).filter(function (k) { return k.split('/')[0] === item; });
  return own.length > 0 && setKeys.length === own.length &&
         setKeys.every(function (k) { return own.indexOf(k) !== -1; });
}
var XAPI_ITEM_RESULT = {};
Object.keys((typeof XAPI_EVAL_ITEMS !== 'undefined') ? XAPI_EVAL_ITEMS : {}).forEach(function (item) {
  XAPI_ITEM_RESULT[item] = function () {
    if (_itemIsPartSet(item)) return partResult();
    var keys = _partQKeys(true).filter(function (k) { return k.split('/')[0] === item; });
    var n = keys.filter(function (k) { return !!XAPI_Q_RESULTS[k]; }).length;
    return { success: keys.length > 0 && n === keys.length, score: { scaled: keys.length ? n / keys.length : 0 } };
  };
});

/* ═══════════════════ The end of the component ═══════════════════ */

/* The button whose click ends this component: the last screen's המשך / סיימתי (every last screen
   here is a scroll or a closing screen, never an engine question screen of its own). */
function lastScreenButton() {
  var e = partEndScreen();
  if (_eq(e)) return document.getElementById('q' + e + '-check');
  return document.getElementById('s' + e + '-continue') ||
         document.querySelector('.screen[data-screen="' + e + '"] .btn-continue');
}

/* The component result, from XAPI_Q_RESULTS (the same truth the 'answered' statements carried).
   Unanswered questions count as not correct.
   • PART_PASS (the first screen promises "K of N": 02 = 3 of 4 sections, 03 = all of 001's two,
     06 / 07 = 3 of 4): success = passed >= need, scaled = passed / N. A set is one promised section;
     it passes when every catalogue question in it is right (02's section ג is q3 + q4).
   • no promise: 05 = success at XAPI_PART_PASS (60 %, MOE 2026-10-08); 01 = success true with its
     score; 04 (no question) = success true, no score. */
function _setsPassed(sets) {
  return sets.filter(function (set) {
    return set.every(function (k) { return XAPI_Q_RESULTS[k] === true; });
  }).length;
}
function partResult() {
  var pass = (typeof PART_PASS !== 'undefined') ? PART_PASS : null;
  if (pass && pass.sets) {
    var passed = _setsPassed(pass.sets);
    return { success: passed >= pass.need, score: { scaled: passed / pass.sets.length } };
  }
  var keys = _partQKeys(true);
  if (!keys.length) return { success: true };
  var n = keys.filter(function (k) { return !!XAPI_Q_RESULTS[k]; }).length;
  var scaled = n / keys.length;
  var share = (typeof XAPI_PART_PASS === 'number') ? XAPI_PART_PASS : null;
  return { success: share === null ? true : scaled >= share, score: { scaled: scaled } };
}

/* ── A mid-component stop (XAPI_STOP; only 03 declares one, at s15) ──
   s14 promises "ענו נכון על כל הסעיפים כדי להתקדם". Below that, the forward click off s15 (its
   המשך) ends the component there ('completed', success:false) and the harder question (s16-s17) is
   not shown. FAILS OPEN: every question of every set must have a recorded result before the
   verdict counts. */
function _stop() { return (typeof XAPI_STOP !== 'undefined' && XAPI_STOP) ? XAPI_STOP : null; }
function _stopFailed() {
  var s = _stop();
  if (!s || !s.sets) return false;
  var complete = s.sets.every(function (set) {
    return set.every(function (k) { return typeof XAPI_Q_RESULTS[k] === 'boolean'; });
  });
  if (!complete) return false;
  return _setsPassed(s.sets) < s.need;
}
function stopBlocks(n) { var s = _stop(); return !!s && n === s.at && inPart(n) && _stopFailed(); }
function stopButton() {
  var s = _stop();
  if (!s) return null;
  return document.getElementById('q' + s.at + '-check') || document.getElementById('s' + s.at + '-continue');
}

/* End the component HERE, on the stop screen. Idempotent (ledger-guarded); navigates nowhere. */
function endComponentAtStop() {
  var res = partResult();
  try { xapiEndComponent(res, stopButton()); } catch (e) { console.error('[xAPI] end at stop', e); }
  try { setUnitResult(partResultKey(), 'fail'); } catch (e) { console.error('[resume] result', e); }
  flushResumeSave();
}

function partResultKey() { return 'methodica_ar_science_materials_uses_01_c' + currentPartSlug().slice(-2) + '_result'; }

/* engine.js goTo() calls this instead of hopping when n leaves [PART_FIRST, PART_LAST].
   Forward off the end screen = the learner's last click: report the component, disable the button,
   record the verdict, flush - and navigate NOWHERE (the platform owns routing, §8.12). Only a
   DEV_NAV walkthrough (?dev=1 without ?registration) goes on to the next component. */
function partExit(dir, n) {
  if (_restoring) return;
  if (dir < 0) {
    if (DEV_NAV) goToPrevPart();
    return;
  }
  var e = partEndScreen();
  if (currentScreen !== e) return;
  /* an engine question on the end screen must be answered */
  if (_eq(e) && !(quizState[e] && quizState[e].done)) return;
  var res = partResult();
  try { xapiEndComponent(res, lastScreenButton()); } catch (err) { console.error('[xAPI] end component', err); }
  try { setUnitResult(partResultKey(), res.success ? 'pass' : 'fail'); } catch (err) { console.error('[resume] result', err); }
  flushResumeSave();
  if (DEV_NAV && window.PART_CONFIG && window.PART_CONFIG.next) goToNextPart();
}

/* The keyboard is engine.js navArrow (QA 10.11.26): an arrow presses the screen's own forward / back
   control, never past an unanswered question or a locked gate; under DEV_NAV the raw walk. */

/* ═══════════════════ Resume hooks ═══════════════════
   RESUME_ENABLED is true (29.11.2026). One state document per component (40-resume.js v6): where
   the learner is, the verdicts, every engine question's state (submitted AND pending, §8.8 rule 4,
   the embedded ones included), and the hand-built screens' state (`mu`):
     vid   01 s0 / s9 - the video was watched to its end (the המשך gate, §6.9.3)
     sc    01 s4      - which scratch cards are revealed (the gate)
     hub   01 s5      - which tests were opened (only the tap hint reads it; the ✓ and the gate
                        follow the answered questions)
     flip  01 s10     - which cards were turned (the gate)
     ln    06 s24     - the line matching: the joins, attempts, the verdict and the answer toggle
     open  04 s20     - the free text (it opens המשך)
   Not saved, by design: the narration (never gates), the companion clips, the click / scroll hints,
   a card's current face on s10 (the gate is what matters; the cards come back face up). */

/* What an engine question needs to come back. lastWrongSig is this unit's Retry gate (it also
   carries the submitted wrong answer, which the pending painter reads back); tgl is the side of the
   answer toggle that shows. retryOk / retryVals / heldToken are NOT stored: the painters re-derive
   them through the engine's own markers. */
var RESUME_Q_FIELDS = ['attempts', 'done', 'wasCorrect', 'hintUsed', 'selected', 'selectedSet', 'lastWrongSig', 'tgl', 'drops'];
var MU_SCREENS = { vid: [0, 9], sc: [4], hub: [5], flip: [10], ln: [24], open: [20] };
function _muHere(k) { return MU_SCREENS[k].some(function (n) { return inPart(n); }); }

function _copy(o) { return JSON.parse(JSON.stringify(o == null ? null : o)); }
function _pick(src, fields) {
  var o = {};
  fields.forEach(function (k) {
    if (src[k] === undefined) return;
    o[k] = (src[k] && typeof src[k] === 'object') ? _copy(src[k]) : src[k];
  });
  return o;
}

/* This component's payload. */
function capturePartPayload() {
  var qs = {};
  _partQuestions().forEach(function (q) { qs[q.screen] = _pick(quizState[q.screen], RESUME_Q_FIELDS); });
  var p = { currentScreen: currentScreen, qResults: _copy(XAPI_Q_RESULTS), q: qs };
  var mu = {};
  if (_muHere('vid')) mu.vid = _copy(MU_VID);
  if (_muHere('sc')) mu.sc = MU_SC.revealed.slice();
  if (_muHere('hub')) mu.hub = _copy(MU_HUB.visited);
  if (_muHere('flip')) mu.flip = _copy(mcFlipState.flipped);
  if (_muHere('ln') && document.getElementById('ln41')) {
    mu.ln = { map: _copy(muLn.map), done: !!muLn.done, tries: muLn.tries || 0, locked: _copy(muLn.locked), showing: muLn.showing };
  }
  if (_muHere('open')) { var ta = document.getElementById('s20-answer'); if (ta) mu.open = ta.value; }
  if (Object.keys(mu).length) p.mu = mu;
  return p;
}

/* Refill an object in place - other files hold the reference. */
function _refill(target, src) {
  Object.keys(target).forEach(function (k) { delete target[k]; });
  Object.keys(src || {}).forEach(function (k) { target[k] = src[k]; });
}
function _bools(src) {
  var o = {};
  Object.keys(src || {}).forEach(function (k) { if (src[k]) o[k] = true; });
  return o;
}

/* Restores the variables. Idempotent - applyExecutionState runs it twice. Runs BEFORE goTo, so the
   entry hooks (muVidEnter, muScratchEnter, muHubEnter, mcFlipEnter, m2SSEnter / cmSSGate,
   muOpenGate) already find the restored state and set their gates from it. */
function applyResumeVars(st) {
  if (!st) return;
  if (st.qResults && typeof st.qResults === 'object') {
    _refill(XAPI_Q_RESULTS, {});
    Object.keys(st.qResults).forEach(function (k) { XAPI_Q_RESULTS[k] = !!st.qResults[k]; });
  }
  var qs = st.q || {};
  Object.keys(qs).forEach(function (key) {
    var n = Number(key), q = _pq(n);
    if (!q || !_inPartQ(q) || !quizState[n]) return;
    var src = qs[key] || {};
    RESUME_Q_FIELDS.forEach(function (k) {
      if (src[k] === undefined) return;
      quizState[n][k] = (src[k] && typeof src[k] === 'object') ? _copy(src[k]) : src[k];
    });
  });
  var mu = (st.mu && typeof st.mu === 'object') ? st.mu : {};
  if (mu.vid && _muHere('vid')) _refill(MU_VID, _bools(mu.vid));
  if (Array.isArray(mu.sc) && _muHere('sc')) mu.sc.forEach(function (v, i) { if (i < MU_SC.revealed.length) MU_SC.revealed[i] = !!v; });
  if (mu.hub && _muHere('hub')) _refill(MU_HUB.visited, _bools(mu.hub));
  if (mu.flip && _muHere('flip')) _refill(mcFlipState.flipped, _bools(mu.flip));
  if (mu.ln && _muHere('ln')) {
    _refill(muLn.map, mu.ln.map || {});
    _refill(muLn.locked, _bools(mu.ln.locked));
    muLn.done = !!mu.ln.done;
    muLn.tries = Number(mu.ln.tries) || 0;
    muLn.showing = mu.ln.showing === 'key' ? 'key' : 'mine';
    muLn.pick = null;
    if (muLn.done) cmSS.L41 = { done: true };
  }
  if (typeof mu.open === 'string' && _muHere('open')) {
    var ta = document.getElementById('s20-answer');
    if (ta) ta.value = mu.open;
  }
}

/* Nothing here lives only in the DOM once the painters have run. */
function applyResumeDom(st) { /* intentionally empty - see restoreScreenUI */ }

/* The dispatch - a branch for every stateful screen type (§8.8 rule 11). Every painter repaints
   from state, never resets it, never reports, is idempotent and safe on a clean screen. */
function restoreScreenUI(n) {
  if (!inPart(n)) return;
  if (n === 4) paintScratch();
  if (n === 20) muOpenGate(20);
  if (n === 24) paintLines();
  var q = _eq(n);
  if (q) paintQuestion(n, q);
  var emb = QUESTIONS.filter(function (x) { return x.embedIn === n; });
  if (emb.length) {
    emb.forEach(function (x) { paintQuestion(x.screen, x); });
    /* the scroll's own reveal, gate and stepper strip, from the repainted state */
    try { cmSSReveal(n); cmSSGate(n); } catch (e) {}
    try { m2SSStepper(n); } catch (e) {}
  }
}

/* ── 01 s4: the revealed scratch cards (muScratchEnter has already painted the covered ones and set
   the gate from MU_SC.revealed) ── */
function paintScratch() {
  document.querySelectorAll('#s4 .au-scratch').forEach(function (card) {
    if (!MU_SC.revealed[card.dataset.index]) return;
    card.classList.add('is-revealed');
    card.classList.remove('is-scratching');
    card.setAttribute('aria-expanded', 'true');
    var cv = card.querySelector('.au-scratch-cover');
    try { var x = cv.getContext('2d'); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.restore(); } catch (e) {}
  });
  if (MU_SC.revealed.some(Boolean)) muDropHint('s4-hint-scratch');
}

/* ── 06 s24: the lines, exactly as muLnCheck leaves them (unit.js) ── */
function paintLines() {
  if (!document.getElementById('ln41')) return;
  var box = document.getElementById('ln41-feedbox'), chk = document.getElementById('ln41-check');
  var items = document.querySelectorAll('#ln41 .mu-li'), tests = document.querySelectorAll('#ln41 .mu-lt');
  if (muLn.done) {
    var right = [0, 1, 2].filter(function (i) { return muLn.map[i] === MU_LN_KEY[i]; }).length, all = right === 3;
    items.forEach(function (b) { b.disabled = true; });
    tests.forEach(function (b) { b.disabled = true; });
    if (box) {
      var title = all ? 'صحيح جدًا!' : (right > 0 ? FB_PARTIAL_FINAL : FB_FINAL_NONCHOICE);
      box.className = 'quiz-feedbox ' + (all ? 'is-correct' : 'is-wrong');
      box.innerHTML = '<div class="scq-fb-title">' + title + '</div><div class="fb-body">' + MU_LN_FB + '</div>' +
        (all ? '' : '<button type="button" class="fb-answer-toggle" onclick="muLnToggle(this)">' +
          (muLn.showing === 'key' ? 'الانتقال إلى إجابتي' : 'الانتقال إلى الإجابة الصحيحة') + '</button>');
    }
    if (all || muLn.showing !== 'key') { muLnMarks(muLn.map); muLnDraw(); }
    else { muLnMarks(muLnKeyMap()); muLnDraw(muLnKeyMap()); muLnOk(); }
    if (chk) chk.disabled = true;
    cmSS.L41 = { done: true };
    return;
  }
  /* pending: the joins drawn, the ✓ of a retry kept (one attempt today, MU_LN_MAX = 1) */
  items.forEach(function (it, i) { it.disabled = !!muLn.locked[i]; it.classList.toggle('mark-ok', !!muLn.locked[i]); it.classList.remove('mark-bad'); });
  tests.forEach(function (t) { t.disabled = Object.keys(muLn.locked).some(function (i) { return MU_LN_KEY[i] === t.dataset.t; }); });
  muLnDraw();
  if (chk) chk.disabled = ![0, 1, 2].every(function (i) { return muLn.map[i]; });
}

/* ── engine questions: single, multi (+ chart hotspots), dropdown, statement, dnd ── */
function _hintBtn(n) { return document.getElementById('q' + n + '-hint'); }
function _retryTitle(q, partial) {
  return q.fb ? { title: partial ? (q.fb.retryPartial || FB_PARTIAL_RETRY) : q.fb.retry, body: partial ? '' : (q.fb.retryBody || '') } : null;
}
/* the answer the last wrong check was given: [selected, selectedSet, drops, tailValue] (quizAnswerSig) */
function _lastWrong(st) {
  try { var a = JSON.parse(st.lastWrongSig); return Array.isArray(a) ? a : []; } catch (e) { return []; }
}
function _ddSelects(n) { return Array.prototype.slice.call(document.querySelectorAll('#q' + n + ' .dd-select')); }
function _ddSync(n) { _ddSelects(n).forEach(function (s) { try { quizDdSync(s); } catch (e) {} }); }

/* Put the learner's own answer back on the screen with no verdict marks: the state every marker
   of the engine starts from. */
function _paintAnswer(n, q, st) {
  var sec = document.getElementById('q' + n);
  sec.classList.remove('is-solved');
  var vals = st.selectedSet || [];
  if (q.type === 'single' || q.type === 'multi') {
    var picked = q.type === 'multi' ? vals : (st.selected ? [st.selected] : []);
    sec.querySelectorAll('.scq-opt').forEach(function (o) {
      o.classList.remove('selected', 'correct', 'wrong', 'locked');
      var on = picked.indexOf(o.dataset.id) !== -1;
      if (on) o.classList.add('selected');
      o.setAttribute('aria-checked', on ? 'true' : 'false');
    });
  } else if (q.type === 'dropdown') {
    _ddSelects(n).forEach(function (s, i) {
      s.value = vals[i] || '';
      if (!vals[i]) s.selectedIndex = 0;
      s.classList.remove('wrong', 'correct');
      s.disabled = false;
    });
    try { quizFitSelects(n); } catch (e) {}
    _ddSync(n);
  } else if (q.type === 'statement') {
    sec.querySelectorAll('.stmt-row').forEach(function (row, i) {
      row.classList.remove('wrong', 'correct');
      row.querySelectorAll('.stmt-pill').forEach(function (p) {
        p.classList.remove('correct', 'wrong');
        p.classList.toggle('selected', p.dataset.val === vals[i]);
        p.disabled = false;
      });
    });
  } else if (q.type === 'dnd') {
    st.heldToken = null;
    q.zones.forEach(function (_, i) {
      var box = document.getElementById('q' + n + '-zone-' + i);
      if (box) box.classList.remove('mark-ok', 'mark-bad');
    });
    quizDndRender(n, q);
  }
}
function _hasAnswer(q, st) {
  if (q.type === 'single') return !!st.selected;
  if (q.type === 'dnd') return Object.keys(st.drops || {}).length > 0;
  return (st.selectedSet || []).some(function (v) { return !!v; });
}
/* what live play requires before צדקתי? opens */
function _answerReady(q, st) {
  var vals = st.selectedSet || [];
  if (q.type === 'single') return !!st.selected;
  if (q.type === 'multi') return vals.length > 0;
  if (q.type === 'dnd') return Object.keys(st.drops || {}).length >= (q.minDrops || q.zones.length);
  if (q.type === 'statement') return vals.length >= q.statements.length && !vals.some(function (v) { return !v; });
  return vals.length >= q.blanks.length && !vals.some(function (v) { return !v; });
}

/* The finished look: exactly what quizCheck's correct / final-wrong branches leave, in their
   order. `partial` is read BEFORE quizMarkOutcome, as quizCheck does. */
function _paintDone(n, q, st) {
  var hb = _hintBtn(n);
  if (hb) hb.style.display = 'none';
  if (st.wasCorrect) {
    quizMarkOutcome(n, q, true);
    quizShowFeedback(n, 'correct', q.fb && q.fb.correct);
  } else {
    var partial = quizIsPartial(q, st);
    quizMarkOutcome(n, q, false);
    var fb = q.fb ? Object.assign({}, q.fb.wrong) : null;
    if (fb && partial) fb.title = q.fb.finalPartial || FB_PARTIAL_FINAL;
    quizShowFeedback(n, 'wrong', fb);
    if (q.type === 'value-input' || q.type === 'dnd' || (q.type === 'dropdown' && q.answerToggle !== false)) quizAnswerToggleAdd(n, q);
    /* §8.10 - the toggle opens on the solution, exactly as live; "my answer" is re-applied by
       pressing it once (st.tgl is kept by initQuizFieldSaves' click listener) */
    var tb = document.querySelector('#q' + n + '-feedbox .fb-answer-toggle');
    if (st.tgl === 'answer' && tb) { tb.click(); st.tgl = 'answer'; }
  }
  quizFinish(n);   // stepper, locked options, the finished button, the scroll's resolved hook
  if (q.type === 'dropdown') _ddSync(n);
}

/* The first-wrong look, or a plain pending answer. Each type keeps what live play keeps: the ✓ on
   what was right and is unchanged, the ✗ and the retry line only while nothing changed. */
function _paintPending(n, q, st) {
  var sec = document.getElementById('q' + n);
  var check = document.getElementById('q' + n + '-check');
  if (check) navLabel(check, 'هل إجابتي صحيحة؟');
  quizHideFeedback(n);
  var untouched = false;
  if (st.attempts > 0) {
    var hb = _hintBtn(n);
    if (hb && q.hintPolicy === 'after-wrong') hb.style.visibility = 'visible';
    if (st.lastWrongSig) {
      var lw = _lastWrong(st), lwSel = lw[0], lwSet = Array.isArray(lw[1]) ? lw[1] : [];
      if (q.type === 'single') {
        /* the retry took the wrong pick off: untouched while nothing is picked */
        if (!st.selected) {
          var w = lwSel ? sec.querySelector('.scq-opt[data-id="' + lwSel + '"]') : null;
          if (w) w.classList.add('wrong');
          quizShowFeedback(n, 'wrong', _retryTitle(q, false));
          untouched = true;
        }
      } else if (q.type === 'multi') {
        var picked = st.selectedSet || [];
        var kept = lwSet.filter(function (id) { return (q.correctSet || []).indexOf(id) !== -1; });
        kept.forEach(function (id) {
          if (picked.indexOf(id) === -1) return;
          var k = sec.querySelector('.scq-opt[data-id="' + id + '"]');
          if (k) k.classList.add('correct');
        });
        untouched = kept.length === picked.length && kept.every(function (id) { return picked.indexOf(id) !== -1; });
        if (untouched) {
          lwSet.forEach(function (id) {
            if (kept.indexOf(id) !== -1) return;
            var o = sec.querySelector('.scq-opt[data-id="' + id + '"]');
            if (o) o.classList.add('wrong');
          });
          quizShowFeedback(n, 'wrong', _retryTitle(q, kept.length > 0));
        }
      } else if (quizAnswerSig(st) === st.lastWrongSig) {
        /* dropdown / dnd still holding the submitted answer: the retry marks and line, through the
           engine's own marker (it also sets retryOk / retryVals for the next edit) */
        var partial = quizIsPartial(q, st);
        quizMarkRetry(n, q);
        quizShowFeedback(n, 'wrong', _retryTitle(q, partial));
        untouched = true;
      } else if (q.type === 'dropdown') {
        st.retryVals = lwSet.slice();
        st.retryOk = lwSet.map(function (v, i) { return !!q.blanks[i] && v === q.blanks[i].correct; });
        _ddSelects(n).forEach(function (s, i) { s.classList.toggle('correct', !!st.retryOk[i] && s.value === st.retryVals[i]); });
      } else if (q.type === 'dnd') {
        /* an edited board: the ✓ stays on a slot that still holds its right card */
        var board = lw[2] || {}, drops = st.drops || {};
        q.zones.forEach(function (z, i) {
          var box = document.getElementById('q' + n + '-zone-' + i);
          if (box && board[i] !== undefined && drops[i] === board[i] && quizDndZoneOk(z, board[i])) box.classList.add('mark-ok');
        });
      }
    }
  }
  if (q.type === 'dropdown') _ddSync(n);
  /* live, the check stays shut after a retry "until a new selection"; quizSetCheck adds the
     Retry gate (the same answer as the last wrong one) */
  quizSetCheck(n, untouched || !_answerReady(q, st));
}

function paintQuestion(n, q) {
  var st = quizState[n];
  if (!st || !document.getElementById('q' + n)) return;
  if (!st.done && !st.attempts && !_hasAnswer(q, st)) return;      // clean screen - leave untouched
  _paintAnswer(n, q, st);
  if (st.done) _paintDone(n, q, st);
  else _paintPending(n, q, st);
  try { quizStepperUpdate(n); } catch (e) {}
}

/* The hand-built screens' commitments (unit.js): a gate earned or a verdict given is flushed at once
   (§6.9.3, §8.3); anything else waits for the debounced save. */
function onUnitState(flush) {
  if (flush) flushResumeSave(); else scheduleResumeSave();
}

/* Every navigation repaints the target screen from state (engine.js goTo, after
   resetScreenState). Skipped while restoring - applyExecutionState paints explicitly. */
function repaintScreen(n) {
  if (_restoring) return;
  beginRepaint();
  try {
    restoreScreenUI(n);
    restoreEndedButton();
  } catch (e) { console.error('[resume] repaintScreen', e); }
  finally { endRepaint(); }
}

/* Replay a saved payload onto this component (character-materials-02's). */
function applyExecutionState(st, screenOverride) {
  if (!st) return;
  _restoring = true;
  var _origSend = window.sendStatement720;
  window.sendStatement720 = function () {};
  var _inRange = function (v) {
    return typeof v === 'number' && v >= PART_FIRST && v <= PART_LAST &&
      !!document.querySelector('.screen[data-screen="' + v + '"]');
  };
  try {
    applyResumeVars(st);
    var _n = _inRange(screenOverride) ? screenOverride
           : (_inRange(st.currentScreen) ? st.currentScreen : PART_FIRST);
    goTo(_n);
    applyResumeVars(st);
    applyResumeDom(st);
    restoreScreenUI(currentScreen);
    restoreEndedButton();
  } catch (e) {
    console.error('[resume] apply', e);
  } finally {
    window.sendStatement720 = _origSend;
    _restoring = false;
  }
  try { xapiSeedAnsweredFromResume(); } catch (e) {}
  xapiCurrentItem = null;
}

/* Pending answers are saved as they are made (O-2): a pick, a drop or a typed value arms the
   debounced save. Bubble phase on document, so the element's own handler has already updated its
   state. */
function initQuizFieldSaves() {
  var arm = function (e) {
    var t = e && e.target;
    if (t && t.closest && t.closest('.quiz-screen, .screen')) scheduleResumeSave();
  };
  document.addEventListener('input', arm);
  document.addEventListener('change', arm);
  document.addEventListener('click', function (e) {
    var t = e && e.target, tg = t && t.closest ? t.closest('.fb-answer-toggle') : null;
    if (tg && !resumeIsPainting()) {
      var sec = tg.closest('.quiz-screen');
      var st = sec ? quizState[Number(sec.dataset.screen)] : null;
      if (st) st.tgl = tg.dataset.mode;
    }
    arm(e);
  });
  document.addEventListener('pointerup', arm);
}
function onCustomState() { scheduleResumeSave(); }

/* The part's own boot, called once from 90-boot.js (was engine.js's DOMContentLoaded block):
   build the question screens, scale, land. */
function partBoot() {
  if (typeof quizBuildScreens === 'function') quizBuildScreens();
  scaleApp();
  /* NOT a hard goTo(0): goTo() treats n < PART_FIRST as leaving the component. */
  goTo(firstScreen());
}
