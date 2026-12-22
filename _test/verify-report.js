/* ═══════════════════ verify-report - methodica-ar-science-materials-uses-01 ═══════════════════
   NOT DEPLOYED. Every component booted through the REAL loader (harness.js) and walked by the
   scripted learner (drive.js) through the page's own handlers:
     right   - every question right at once: each answered.last response equals Kata's
               correctXapiResponsesPattern (_test/kata-patterns.json) character for character,
               every item opened and closed once, in screen order, the component 'completed' once,
               last, with the promised result.
     retry   - wrong once, then right: answered (false) then answered.last (true) per question with
               two attempts; one answered.last where there is one attempt.
     wrong   - wrong on every attempt: the result below every promise; 03 stops at screen 15.
   Plus: the pass lines one below / on the line (02, 05, 06, 07), the 03 stop on one wrong, hints
   reported once, Back never closes an item, the two opted-in videos (played / paused), nothing
   sent before the component 'initialized', no console error, no identifier declared in two files.
   Written for this unit on methodica-science-temp-volume-01/_test/verify-report.js.

     NODE_PATH=%LOCALAPPDATA%/lomda-test-tf/node_modules node _test/verify-report.js [group,group]
   groups: walk, pass, stop, hint, back, video, names */
'use strict';
const H = require('./harness');
const DRIVE = require('./drive');
const fs = require('fs');
const path = require('path');
const R = H.makeReporter('verify-report');
const only = (process.argv[2] || '').split(',').filter(Boolean);
const want = g => !only.length || only.includes(g);

const KATA = JSON.parse(fs.readFileSync(path.join(__dirname, 'kata-patterns.json'), 'utf8'));
const cfg = (p, name) => p.json('typeof ' + name + ' === "undefined" ? null : ' + name);
/* the stub logs a question as opts.questionId, an item / component as objectId */
const objId = s => String((s.opts && s.opts.questionId) || s.objectId || '');
const itemOf = id => (String(id).replace(/\/$/, '').match(/-(\d{3})$/) || [])[1] || null;
const qKeyOf = id => { const m = String(id).match(/-(\d{3})\/(q\d+)\/?$/); return m ? m[1] + '/' + m[2] : null; };

async function bootDriven(c, opts) {
  const p = H.boot(c, opts);
  await p.ready;
  p.exec(DRIVE);
  return p;
}

/* every '<item>/<qKey>' this component reports, with the engine screen (or 'L41') that asks it */
function qKeys(p) {
  const out = {};
  const qmap = cfg(p, 'XAPI_QMAP') || {}, sm = cfg(p, 'XAPI_STMT_MAP') || {}, ln = cfg(p, 'XAPI_LN_QKEY');
  Object.keys(qmap).forEach(n => { out[qmap[n][0] + '/' + qmap[n][1]] = Number(n); });
  Object.keys(sm).forEach(n => sm[n].forEach(m => { out[m[0] + '/' + m[1]] = Number(n); }));
  if (ln) out[ln[0] + '/' + ln[1]] = 'L41';
  return out;
}
function maxAttempts(p, n) {
  if (n === 'L41') return p.val('MU_LN_MAX');
  return p.val('QUESTIONS.find(function (x) { return x.screen === ' + n + '; }).maxAttempts');
}

/* the component result the promises give, from the page's own declarations */
function expectResult(p, keys, results) {
  const pass = cfg(p, 'PART_PASS'), share = cfg(p, 'XAPI_PART_PASS'), evals = cfg(p, 'XAPI_EVAL_ITEMS') || {};
  if (pass && pass.sets) {
    const passed = pass.sets.filter(s => s.every(k => results[k] === true)).length;
    return { success: passed >= pass.need, scaled: passed / pass.sets.length };
  }
  const ks = keys.filter(k => evals[k.split('/')[0]]);
  if (!ks.length) return { success: true, scaled: null };
  const n = ks.filter(k => results[k]).length;
  return { success: typeof share === 'number' ? n / ks.length >= share : true, scaled: n / ks.length };
}

async function walk(c, plan) {
  const tag = c + ':' + plan;
  const p = await bootDriven(c);
  const KQ = qKeys(p), keys = Object.keys(KQ);
  const end = p.json('(function(){ __drive.walk({}, { plan: ' + JSON.stringify(plan) + ' }); return currentScreen; })()');
  const S = p.loadStmts();
  const verbs = S.map(s => s.verb);
  R.ok(tag, 'first statement is the component initialized', S[0] && S[0].verb === 'initialized' && S[0].objectType === 'onlinelesson', JSON.stringify(S[0]));
  R.eq(tag, 'walk ends on the last screen (or the 03 stop)', end, c === '03' && plan === 'wrong' ? 15 : H.RANGE[c][1]);
  const ans = S.filter(s => /^answered/.test(s.verb));
  const stopped = c === '03' && plan === 'wrong';
  const reached = stopped ? keys.filter(k => /^001\//.test(k)) : keys;
  reached.forEach(k => {
    const mine = ans.filter(s => qKeyOf(objId(s)) === k);
    const last = mine.filter(s => s.verb === 'answered.last');
    const kk = c + '-' + k;
    R.eq(tag, k + ' answered.last once', last.length, 1);
    const resp = last[0] && last[0].result && last[0].result.response;
    if (plan === 'right') {
      R.eq(tag, k + ' response = Kata pattern', resp, KATA[kk]);
      R.eq(tag, k + ' answered once in all', mine.length, 1);
      R.eq(tag, k + ' success', last[0] && last[0].result && last[0].result.success, true);
    } else if (plan === 'retry' && maxAttempts(p, KQ[k]) > 1) {
      R.eq(tag, k + ' answered (wrong) then answered.last (right)', mine.map(s => [s.verb, s.result.success]), [['answered', false], ['answered.last', true]]);
      R.eq(tag, k + ' right response = Kata pattern', resp, KATA[kk]);
    } else if (plan === 'retry') {
      R.eq(tag, k + ' one attempt: a single wrong answered.last', mine.map(s => [s.verb, s.result.success]), [['answered.last', false]]);
    } else {
      R.eq(tag, k + ' ends wrong', last[0] && last[0].result && last[0].result.success, false);
      R.ok(tag, k + ' wrong response differs from the pattern', resp !== KATA[kk], resp);
    }
  });
  if (stopped) R.eq(tag, 'nothing answered past the stop', ans.filter(s => /^002\//.test(qKeyOf(objId(s)) || '')).length, 0);
  R.eq(tag, 'no answered outside the map', ans.filter(s => !keys.includes(qKeyOf(objId(s)))).length, 0);
  /* items: each opened and closed once, in screen order */
  const map = cfg(p, 'SCREEN_TO_SUBCONTENT') || {};
  const itemsSeen = [...new Set(Object.keys(map).map(Number).sort((a, b) => a - b).filter(n => n <= end).map(n => map[n] && map[n][0]).filter(Boolean))];
  const inits = S.filter(s => s.verb === 'initialized' && itemOf(objId(s))).map(s => itemOf(objId(s)));
  const comps = S.filter(s => s.verb === 'completed' && itemOf(objId(s))).map(s => itemOf(objId(s)));
  /* the 01 hub returns from each test popup (s6-s8 -> s5): same item, nothing re-sent */
  R.eq(tag, 'items initialized in screen order, once each', inits, itemsSeen);
  R.eq(tag, 'items completed once each', comps.slice().sort(), itemsSeen.slice().sort());
  /* the component */
  const compDone = S.filter(s => s.verb === 'completed' && s.objectType === 'onlinelesson');
  R.eq(tag, 'component completed once', compDone.length, 1);
  R.eq(tag, 'component completed is the last statement', verbs[verbs.length - 1], 'completed');
  const results = cfg(p, 'XAPI_Q_RESULTS') || {};
  const exp = expectResult(p, keys, results);
  const r = compDone[0] && compDone[0].result || {};
  R.eq(tag, 'component success', r.success, exp.success);
  if (exp.scaled !== null) R.eq(tag, 'component scaled', r.score && r.score.scaled, exp.scaled);
  if (plan === 'right') R.eq(tag, 'all right -> success', r.success, true);
  if (plan === 'wrong' && cfg(p, 'PART_PASS')) R.eq(tag, 'all wrong -> below the promise', r.success, false);
  R.ok(tag, 'the end button is disabled after the last click', p.val('(function(){ var b = (typeof lastScreenButton === "function") && lastScreenButton(); return !b || b.disabled; })()') === true || stopped);
  R.eq(tag, 'no console error', p.errors, []);
  p.close();
}

/* one below / on the pass line: the first `right` sets right, the rest wrong */
async function passLine(c, rightSets) {
  const tag = c + ':pass' + rightSets;
  const p = await bootDriven(c);
  const pass = cfg(p, 'PART_PASS'), share = cfg(p, 'XAPI_PART_PASS'), KQ = qKeys(p);
  const sets = pass ? pass.sets : Object.keys(KQ).sort().map(k => [k]);
  const plans = {};
  sets.forEach((set, i) => set.forEach(k => { plans[KQ[k]] = i < rightSets ? 'right' : 'wrong'; }));
  p.exec('__drive.walk(' + JSON.stringify(plans) + ')');
  const done = p.loadStmts().filter(s => s.verb === 'completed' && s.objectType === 'onlinelesson');
  /* the promises as the screens state them (s12, s23, s26: "at least 3 of 4"; 05: the 60 % default of 2) -
     fixed here, never read back from the page, so a moved line in script.js is caught */
  const need = { '02': 3, '05': 2, '06': 3, '07': 3 }[c];
  R.eq(tag, 'the page line = the promise', pass ? pass.need : Math.ceil(share * sets.length), need);
  R.eq(tag, 'component completed once', done.length, 1);
  R.eq(tag, 'success at ' + rightSets + ' right (need ' + need + ')', done[0] && done[0].result.success, rightSets >= need);
  /* the item: 02 / 06 / 07 = the whole promised set, so its result is the component's (MOE 22.12.26);
     05 has no promise: success only when both its questions are right */
  const item = p.loadStmts().filter(s => s.verb === 'completed' && itemOf(objId(s)) === '001').map(s => [s.result.success, s.result.score && s.result.score.scaled]);
  R.eq(tag, 'the item result', item, [[rightSets >= (c === '05' ? 2 : 3), rightSets / (c === '05' ? 2 : 4)]]);
  R.eq(tag, 'no console error', p.errors, []);
  p.close();
}

/* 03: one of the two promised questions wrong ends the component at s15 */
async function stopOne() {
  const tag = '03:stop-one';
  const p = await bootDriven('03');
  const end = p.json('__drive.walk({ 1025: "right", 1026: "wrong" })');
  const S = p.loadStmts();
  R.eq(tag, 'stops on 15', end, 15);
  const done = S.filter(s => s.verb === 'completed' && s.objectType === 'onlinelesson');
  R.eq(tag, 'completed once, success false, scaled 0.5', done.map(s => [s.result.success, s.result.score && s.result.score.scaled]), [[false, 0.5]]);
  R.eq(tag, 'the harder item never opens', S.filter(s => s.verb === 'initialized' && itemOf(objId(s)) === '002').length, 0);
  R.eq(tag, 's15 המשך disabled after the stop', p.val('document.getElementById("s15-continue").disabled'), true);
  R.eq(tag, 'no console error', p.errors, []);
  p.close();
  const q = await bootDriven('03');
  const end2 = q.json('__drive.walk({ 1025: "retry", 1026: "retry" })');
  R.eq('03:stop-pass', 'both right (after a retry): no stop, the walk reaches 17', end2, 17);
  q.close();
}

/* hints: open twice, close, reported once - one question per component with a hint button */
async function hints() {
  for (const c of H.COMPONENTS) {
    const p = await bootDriven(c);
    const KQ = qKeys(p);
    const n = p.json('(function(){ var s = ' + JSON.stringify(Object.values(KQ).filter(x => x !== 'L41')) + '.find(function (k) { var q = QUESTIONS.find(function (x) { return x.screen === k; }); return q && q.hintPolicy && q.hintPolicy !== "none" && q.hint; }); return s == null ? null : s; })()');
    if (n == null) { p.close(); continue; }
    const host = p.val('(function(){ var q = QUESTIONS.find(function (x) { return x.screen === ' + n + '; }); return q.embedIn !== undefined ? q.embedIn : q.screen; })()');
    p.exec('goTo(' + host + '); quizOpenHint(' + n + '); quizCloseHint(); quizOpenHint(' + n + '); quizCloseHint();');
    const req = p.loadStmts().filter(s => /^requested/.test(s.verb));
    const expect = Object.keys(KQ).find(k => KQ[k] === n);
    R.eq(c + ':hint', 'question ' + n + ': one requested statement for two opens', req.length, 1);
    R.eq(c + ':hint', 'on its question', req[0] && qKeyOf(objId(req[0])), expect);
    R.eq(c + ':hint', 'no console error', p.errors, []);
    p.close();
  }
}

/* Back never closes an item (guide §6.2, bug B): 01 s2 (002) -> Back to s1 (001) must not close 002;
   forward again closes 001 again (the library drops an unanswered graded item's 'completed' - B-1 -
   so s1's question is answered first). And the hub: s5 -> s6 -> back to s5 sends nothing. */
async function back() {
  const p = await bootDriven('01');
  p.exec('goTo(1); __drive.solve(1, "right"); goTo(2); goTo(1);');
  let S = p.loadStmts();
  R.eq('01:back', 'item 002 not closed by Back to 001', S.filter(s => s.verb === 'completed' && itemOf(objId(s)) === '002').length, 0);
  R.eq('01:back', 'item 001 re-opened on Back', S.filter(s => s.verb === 'initialized' && itemOf(objId(s)) === '001').length, 2);
  p.exec('goTo(2);');
  S = p.loadStmts();
  const c001 = S.filter(s => s.verb === 'completed' && itemOf(objId(s)) === '001').length;
  R.ok('01:back', 'forward again closes 001', p.val('RESUME_ENABLED') ? c001 === 1 : c001 >= 1, 'got ' + c001);
  const n0 = p.loadStmts().length;
  p.exec('goTo(4); goTo(5); goTo(6); goTo(5); goTo(7); goTo(5);');
  S = p.loadStmts().slice(n0);
  R.eq('01:hub', 'the hub round trips open 004 once and close nothing of it', S.filter(s => itemOf(objId(s)) === '004').map(s => s.verb), ['initialized']);
  R.eq('01:back', 'no console error', p.errors, []);
  p.close();
}

/* the two opted-in videos (data-xapi-report = their item): played, paused, played - no orphan */
async function video() {
  const p = await bootDriven('01');
  R.eq('01:video', 'the s0 / s9 videos opt in with their items', p.json('Array.prototype.map.call(document.querySelectorAll("video[data-xapi-report]"), function (v) { return [v.id, v.getAttribute("data-xapi-report")]; })'), [['s0-video', '001'], ['s9-video', '005']]);
  R.eq('01:video', 'no companion loop clip opts in', p.val('document.querySelectorAll("video[loop][data-xapi-report]").length'), 0);
  const n0 = p.loadStmts().length;
  p.exec('var v = document.getElementById("s0-video"); v.dispatchEvent(new Event("play")); Object.defineProperty(v, "readyState", { value: 4, configurable: true }); v.dispatchEvent(new Event("pause")); v.dispatchEvent(new Event("pause")); v.dispatchEvent(new Event("play"));');
  const V = p.loadStmts().slice(n0).filter(s => /played|paused/.test(s.verb));
  R.eq('01:video', 'play, pause, duplicate pause, play -> played, paused, played', V.map(s => s.verb), ['played', 'paused', 'played']);
  R.ok('01:video', 'the object is item 001', V.every(s => itemOf(objId(s)) === '001'), V.map(objId).join(' '));
  R.eq('01:video', 'no console error', p.errors, []);
  p.close();
}

/* no top-level identifier declared in two shared files (the platform files and the engine share
   one global scope) */
function names() {
  const files = fs.readdirSync(path.join(H.BASE, 'unit-js')).filter(f => f.endsWith('.js'));
  const seen = {};
  files.forEach(f => {
    const src = fs.readFileSync(path.join(H.BASE, 'unit-js', f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const m of src.matchAll(/^(?:function\s+([A-Za-z_$][\w$]*)|(?:var|let|const)\s+([A-Za-z_$][\w$]*))/gm)) {
      const n = m[1] || m[2];
      (seen[n] = seen[n] || []).push(f);
    }
  });
  Object.entries(seen).forEach(([n, fs2]) => R.ok('names', n + ' declared once', fs2.length === 1, fs2.join(', ')));
}

(async () => {
  const comps = process.env.COMPS ? H.COMPONENTS.filter(c => new RegExp(process.env.COMPS).test(c)) : H.COMPONENTS;
  if (want('walk')) for (const c of comps) for (const plan of ['right', 'retry', 'wrong']) await walk(c, plan);
  if (want('pass')) { for (const [c, n] of [['02', 3], ['02', 2], ['05', 2], ['05', 1], ['06', 3], ['06', 2], ['07', 3], ['07', 2]]) await passLine(c, n); }
  if (want('stop')) await stopOne();
  if (want('hint')) await hints();
  if (want('back')) await back();
  if (want('video')) await video();
  if (want('names')) names();
  R.done();
})();
