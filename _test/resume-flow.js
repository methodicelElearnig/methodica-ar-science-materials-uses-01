/* ═══════════════════ resume-flow - methodica-ar-science-materials-uses-01 ═══════════════════
   NOT DEPLOYED. Across a reload (a second boot carrying the first one's sessionStorage, where the
   stub keeps the state document and the statement log): what every kind of stateful screen SHOWS
   before and after - single / multi / hotspot / dropdown / statement / drag questions pending, on
   the retry (untouched and edited), finished right and wrong with the answer toggle on either side,
   embedded in their scroll screens; the hand-built screens (the video gates, the scratch cards, the
   hub, the flip cards, the lines, the s20 text); the stop and the ended buttons - plus: nothing
   reported twice, the item ledger across a reload, ?resetState, the document's size.
   Written for this unit on methodica-science-temp-volume-01/_test/resume-flow.js.

     NODE_PATH=%LOCALAPPDATA%/lomda-test-tf/node_modules node _test/resume-flow.js   (TAGS=a,b: only those) */
'use strict';
const H = require('./harness');
const DRIVE = require('./drive');
const R = H.makeReporter('resume-flow');
const ONLY = process.env.TAGS ? process.env.TAGS.split(',') : null;
const want = tag => !ONLY || ONLY.indexOf(tag) !== -1;

/* What the active screen shows: every mark a learner can see, in document order. A card's face on
   s10 (is-flipped) is left out by design: the gate comes back, the cards come back face up. */
const LOOK = `(function () {
  var sc = document.querySelector('.screen.active'); if (!sc) return null;
  var out = [];
  sc.querySelectorAll('.scq-opt, .dd-select, .ddx-btn, .stmt-row, .stmt-pill, .dnd-zone, .dnd-token, .mu-li, .mu-lt, .mu-line, ' +
                      '.au-scratch, .frc-card, .mu-vid-box, .mu-test, .cm-ss-sec, textarea, button, .quiz-feedbox').forEach(function (e) {
    if (e.closest('.ddx-list')) return;
    var cls = ['selected','correct','wrong','locked','is-solved','mark-ok','mark-bad','is-revealed','is-done','is-visited','is-locked',
               'is-joined','is-ok','is-bad','is-correct','is-wrong','is-empty']
      .filter(function (c) { return e.classList.contains(c); }).join('.');
    var v = (e.tagName === 'SELECT' || e.tagName === 'TEXTAREA') ? '=' + e.value : '';
    var d = (e.tagName === 'BUTTON' || e.tagName === 'SELECT' || e.tagName === 'TEXTAREA') ? (e.disabled ? '#off' : '#on') + (e.hidden || e.style.display === 'none' || e.style.visibility === 'hidden' ? '#hid' : '') : '';
    var t = /feedbox/.test(e.className) || e.classList.contains('dnd-zone') ? '"' + e.textContent.replace(/\\s+/g, ' ').trim().slice(0, 50) + '"' : '';
    var m = e.dataset && (e.dataset.mark || e.dataset.mode) ? '@' + (e.dataset.mark || e.dataset.mode) : '';
    out.push((e.id || String(e.className.baseVal != null ? e.className.baseVal : e.className).split(' ')[0]) + ':' + cls + v + d + t + m);
  });
  return { screen: currentScreen, marks: out };
})()`;

async function boot(c, session, extra) {
  const p = H.boot(c, Object.assign({ session }, extra || {}));
  await p.ready;
  await H.sleep(80);
  p.exec(DRIVE);
  return p;
}
const answered = st => st.filter(s => /^answered/.test(s.verb)).length;
const compDone = st => st.filter(s => s.verb === 'completed' && s.objectType === 'onlinelesson');
const itemDone = (st, suf) => st.filter(s => s.verb === 'completed' && s.objectType !== 'onlinelesson' && new RegExp('-' + suf + '/?$').test(s.objectId || '')).length;
const dis = (b, id) => b.val('document.getElementById("' + id + '").disabled');

/* One scenario: act, read the look, reload, read it again. */
async function scenario(tag, c, act, check) {
  if (!want(tag)) return;
  const a = await boot(c);
  a.exec(act);
  await H.sleep(60);
  a.exec('flushResumeSave();');
  const before = a.json(LOOK), stBefore = a.stmts();
  const sess = a.session();
  a.close();
  const b = await boot(c, sess);
  const after = b.json(LOOK), stAfter = b.stmts();
  R.ok(tag, 'lands on the saved screen', after && before && after.screen === before.screen, (before && before.screen) + ' -> ' + (after && after.screen));
  R.eq(tag, 'the screen shows the same', after && after.marks, before && before.marks);
  R.eq(tag, 'no answer re-reported', answered(stAfter), answered(stBefore));
  R.eq(tag, 'no hint re-reported', stAfter.filter(s => s.verb === 'requested.1').length, stBefore.filter(s => s.verb === 'requested.1').length);
  R.ok(tag, 'no console error', a.errors.length === 0 && b.errors.length === 0, a.errors.concat(b.errors).slice(0, 2).join(' | '));
  if (check) await check(b, stBefore, stAfter);
  b.close();
}

(async () => {
  /* ── 01: questions on their own screens ── */
  await scenario('s1-pending', '01', `goTo(1); quizSelect(1, document.querySelector('#q1 .scq-opt[data-id="a"]'));`, async (b) => {
    R.ok('s1-pending', 'the pending pick is back; צדקתי? open', b.val('quizState[1].selected') === 'a' && dis(b, 'q1-check') === false);
  });
  await scenario('s1-final-wrong', '01', `goTo(1); __drive.solve(1, 'wrong');`);
  await scenario('s3-multi-final', '01', `goTo(3); __drive.solve(3, 'wrong');`, async (b) => {
    R.ok('s3-multi-final', 's3 finished wrong', b.val('quizState[3].done') === true && b.val('quizState[3].wasCorrect') === false);
  });
  /* ── 01: the hub and its hotspot questions ── */
  await scenario('hub-two', '01', `goTo(5); muHubOpen(6); __drive.solve(6, 'right'); quizCheck(6); muHubOpen(7); __drive.solve(7, 'wrong'); quizCheck(7);`, async (b) => {
    R.eq('hub-two', 'back on the hub', b.val('currentScreen'), 5);
    R.eq('hub-two', 'two tests ticked', b.val('document.querySelectorAll("#s5 .mu-test.is-visited").length'), 2);
    R.ok('hub-two', 'המשך still shut (one test left)', dis(b, 's5-continue') === true);
  });
  await scenario('hotspot-done', '01', `goTo(5); muHubOpen(8); __drive.solve(8, 'right');`, async (b) => {
    R.eq('hotspot-done', 'lands on the s8 popup, answered', b.val('currentScreen'), 8);
    R.ok('hotspot-done', 'the chosen cell is marked right', b.val('document.querySelector("#q8 .scq-opt.correct") !== null') === true);
  });
  /* ── 01: the video gates, the scratch cards, the flip cards ── */
  await scenario('video-gate', '01', `goTo(0); document.getElementById('s0-video').dispatchEvent(new Event('ended'));`, async (b) => {
    R.ok('video-gate', 's0 המשך open after the reload', dis(b, 's0-continue') === false);
  });
  await scenario('video-shut', '01', `goTo(0); document.getElementById('s0-video').dispatchEvent(new Event('play'));`, async (b) => {
    R.ok('video-shut', 's0 המשך still shut (not watched to its end)', dis(b, 's0-continue') === true);
  });
  await scenario('s9-video', '01', `goTo(9); document.getElementById('s9-video').dispatchEvent(new Event('ended'));`, async (b) => {
    R.ok('s9-video', 's9 המשך open after the reload', dis(b, 's9-continue') === false);
  });
  await scenario('scratch-part', '01', `goTo(4); muScratchReveal(document.querySelector('#s4 .au-scratch[data-index="0"]')); muScratchReveal(document.querySelector('#s4 .au-scratch[data-index="2"]'));`, async (b) => {
    R.eq('scratch-part', 'two cards revealed', b.val('document.querySelectorAll("#s4 .au-scratch.is-revealed").length'), 2);
    R.ok('scratch-part', 'המשך still shut', dis(b, 's4-continue') === true);
  });
  await scenario('scratch-all', '01', `goTo(4); document.querySelectorAll('#s4 .au-scratch').forEach(function (c) { muScratchReveal(c); });`, async (b) => {
    R.ok('scratch-all', 'המשך open', dis(b, 's4-continue') === false);
  });
  await scenario('flip-all', '01', `goTo(10); document.querySelectorAll('#s10 .frc-card').forEach(function (c) { mcFlip(c); });`, async (b) => {
    R.ok('flip-all', 'המשך open after the reload', dis(b, 's10-continue') === false);
  });
  await scenario('flip-part', '01', `goTo(10); mcFlip(document.querySelector('#s10 .frc-card'));`, async (b) => {
    R.ok('flip-part', 'המשך still shut', dis(b, 's10-continue') === true);
  });
  /* ── 02: the scroll of four embedded sections ── */
  await scenario('ss-pending', '02', `goTo(13); quizSelect(1019, document.querySelector('#q1019 .scq-opt[data-id="a"]'));`, async (b) => {
    R.ok('ss-pending', 'the pending pick is back', b.val('quizState[1019].selected') === 'a');
    R.eq('ss-pending', 'the sections after it stay locked', b.val('document.querySelectorAll("#s13 .cm-ss-sec.is-locked").length') > 0, true);
  });
  await scenario('ss-retry', '02', `goTo(13); __drive.answer(1019, 'wrong'); cmEmbedCheck(1019);`, async (b) => {
    const lw = b.json('JSON.parse(quizState[1019].lastWrongSig)')[0];
    b.exec('quizSelect(1019, document.querySelector(\'#q1019 .scq-opt[data-id="' + lw + '"]\'))');
    R.ok('ss-retry', 'the Retry gate survives: the same wrong pick keeps צדקתי? shut', dis(b, 'q1019-check') === true);
    b.exec("__drive.answer(1019, 'right');");
    R.ok('ss-retry', 'another pick opens it', dis(b, 'q1019-check') === false);
  });
  await scenario('ss-multi-retry', '02', `goTo(13); __drive.solve(1019, 'right'); __drive.answer(1020, 'wrong'); cmEmbedCheck(1020);`);
  await scenario('ss-stmt', '02', `goTo(13); __drive.solve(1019, 'right'); __drive.solve(1020, 'right'); __drive.solve(1021, 'wrong');`);
  await scenario('ss-dd-retry', '02', `goTo(13); ['1019','1020','1021'].forEach(function (n) { __drive.solve(Number(n), 'right'); }); __drive.answer(1022, 'wrong'); cmEmbedCheck(1022);`, async (b) => {
    R.ok('ss-dd-retry', '1022 is on its retry', b.val('quizState[1022].attempts') === 1 && b.val('quizState[1022].done') === false);
    R.ok('ss-dd-retry', 'the same answer keeps צדקתי? shut', dis(b, 'q1022-check') === true);
  });
  await scenario('ss-all-done', '02', `goTo(13); [1019, 1020, 1021, 1022].forEach(function (n) { __drive.solve(n, 'right'); });`, async (b) => {
    R.ok('ss-all-done', 's13 המשך open', dis(b, 's13-continue') === false);
    R.eq('ss-all-done', 'no section locked', b.val('document.querySelectorAll("#s13 .cm-ss-sec.is-locked").length'), 0);
  });
  /* ── 03: the drag into slots ── */
  await scenario('dnd-retry', '03', `goTo(17); __drive.solve(1028, 'right'); __drive.answer(1029, 'wrong'); cmEmbedCheck(1029);`, async (b) => {
    R.ok('dnd-retry', 'the same board keeps צדקתי? shut', dis(b, 'q1029-check') === true);
  });
  await scenario('dnd-final', '03', `goTo(17); __drive.solve(1028, 'right'); __drive.solve(1029, 'wrong');`);
  await scenario('dnd-final-mine', '03', `goTo(17); __drive.solve(1028, 'right'); __drive.solve(1029, 'wrong'); document.querySelector('#q1029-feedbox .fb-answer-toggle').click();`, async (b) => {
    R.eq('dnd-final-mine', 'the toggle stays on "my answer"', b.val('document.querySelector("#q1029-feedbox .fb-answer-toggle").dataset.mode'), 'answer');
  });
  /* ── 04: the free text ── */
  await scenario('open-text', '04', `goTo(20); var t = document.getElementById('s20-answer'); t.value = 'בקבוק ומזלג'; t.dispatchEvent(new Event('input', { bubbles: true }));`, async (b) => {
    R.eq('open-text', 'the text is back', b.val('document.getElementById("s20-answer").value'), 'בקבוק ומזלג');
    R.ok('open-text', 'המשך open', dis(b, 's20-continue') === false);
  });
  /* ── 05: a statement with a hint ── */
  await scenario('stmt-pending', '05', `goTo(22); __drive.solve(1036, 'right'); __drive.answer(1037, 'wrong');`);
  /* ── 06: the lines ── */
  await scenario('lines-pending', '06', `goTo(24); __drive.solve(1040, 'right'); muLnPick('i', document.querySelector('#ln41 .mu-li[data-i="0"]')); muLnPick('t', document.querySelector('#ln41 .mu-lt[data-t="energy"]'));`, async (b) => {
    R.eq('lines-pending', 'the join is back', b.json('muLn.map'), { 0: 'energy' });
  });
  await scenario('lines-wrong', '06', `goTo(24); __drive.solve(1040, 'right'); __drive.lines('wrong');`, async (b) => {
    R.ok('lines-wrong', 'done, wrong, the key shown', b.val('muLn.done') === true && b.val('muLn.showing') === 'key');
    R.ok('lines-wrong', 'the next section is open', b.val('document.querySelector("#s24 [data-embed-q=\\"1042\\"]").closest(".cm-ss-sec").classList.contains("is-locked")') === false);
  });
  await scenario('lines-wrong-mine', '06', `goTo(24); __drive.solve(1040, 'right'); __drive.lines('wrong'); document.querySelector('#ln41-feedbox .fb-answer-toggle').click();`, async (b) => {
    R.eq('lines-wrong-mine', 'the toggle stays on "my answer"', b.val('muLn.showing'), 'mine');
  });
  await scenario('lines-right', '06', `goTo(24); __drive.solve(1040, 'right'); __drive.lines('right');`);
  /* ── 07: yes / no statement, dropdown final ── */
  await scenario('dd-final-mine', '07', `goTo(27); __drive.solve(1047, 'right'); __drive.solve(1048, 'right'); __drive.solve(1049, 'wrong'); var tb = document.querySelector('#q1049-feedbox .fb-answer-toggle'); if (tb) tb.click();`);
  /* ── hints ── */
  await scenario('hint', '03', `goTo(15); quizOpenHint(1025); quizCloseHint();`, async (b) => {
    b.exec('quizOpenHint(1025); quizCloseHint();');
    R.eq('hint', 'the hint is not reported again after a reload', b.stmts().filter(s => s.verb === 'requested.1').length, 1);
  });
  /* ── the end, and the stop ── */
  await scenario('ended', '06', `__drive.walk({}, { plan: 'right' });`, async (b, s0, s1) => {
    R.eq('ended', 'one component completed in all', compDone(s1).length, 1);
    R.ok('ended', 'the last button stays disabled', b.val('lastScreenButton().disabled') === true);
    b.exec('lastScreenButton().click(); goTo(24); goTo(25);');
    R.eq('ended', 'a second click sends nothing', compDone(b.stmts()).length, 1);
  });
  /* live round 29.11: a scroll event after the end click ran cmSSGate, which re-opened the end button of a scroll screen */
  for (const [c, n, btn] of [['05', 22, 'lastScreenButton()'], ['03', 15, 'stopButton()']]) {
    const tag = 'ended-scroll-' + c;
    await scenario(tag, c, `__drive.walk({}, { plan: '${c === '03' ? 'wrong' : 'right'}' });`, async (b) => {
      R.ok(tag, 'the end button is disabled after the reload', b.val(btn + '.disabled') === true);
      b.exec('document.getElementById("s${n}-scroll").dispatchEvent(new Event("scroll"));'.replace('${n}', n));
      R.ok(tag, 'a scroll does not re-open it', b.val(btn + '.disabled') === true);
    });
    if (want(tag)) {
      const a = await boot(c);
      a.exec(`__drive.walk({}, { plan: '${c === '03' ? 'wrong' : 'right'}' }); document.getElementById('s${n}-scroll').dispatchEvent(new Event('scroll'));`);
      R.ok(tag, 'live (no reload): a scroll after the end click keeps the button disabled', a.val(btn + '.disabled') === true);
      a.close();
    }
  }
  await scenario('ended-01', '01', `__drive.walk({}, { plan: 'right' });`, async (b, s0, s1) => {
    R.eq('ended-01', 'one component completed, success true', compDone(s1).map(s => s.result && s.result.success), [true]);
    R.ok('ended-01', 'the last button stays disabled', b.val('lastScreenButton().disabled') === true);
  });
  await scenario('stop', '03', `__drive.walk({}, { plan: 'wrong' });`, async (b, s0, s1) => {
    R.eq('stop', 'lands on 15', b.val('currentScreen'), 15);
    R.eq('stop', 'one component completed, success false', compDone(s1).map(s => s.result.success), [false]);
    R.ok('stop', 'the stop button stays disabled', b.val('stopButton().disabled') === true);
    b.exec('stopButton().click();');
    R.eq('stop', 'a click after the reload sends nothing', compDone(b.stmts()).length, 1);
  });
  /* ── item ledger: an item closed before the reload is not closed again after it (§6.2, §8.2) ── */
  await scenario('items', '01', `goTo(0); document.getElementById('s0-video').dispatchEvent(new Event('ended')); goTo(1); __drive.solve(1, 'right'); goTo(2);`, async (b, s0) => {
    R.eq('items', 'lands on 2', b.val('currentScreen'), 2);
    R.eq('items', '001 completed once before the reload', itemDone(s0, '001'), 1);
    b.exec('goTo(1); goTo(2); goTo(1); goTo(2);');
    R.eq('items', '001 still completed once after Back / forward', itemDone(b.stmts(), '001'), 1);
  });
  /* ── ?resetState ── */
  if (want('reset')) {
    const a = await boot('02');
    a.exec(`goTo(13); __drive.solve(1019, 'right'); flushResumeSave();`);
    const sess = a.session(); a.close();
    const b = H.boot('02', { session: sess, search: '?slxapi=1&registration=REG-02&xapiLib=../_test/xapi-720-l.js&resetState' });
    await b.ready; await H.sleep(60);
    R.eq('reset', '?resetState lands on the first screen', b.val('currentScreen'), 12);
    R.eq('reset', '?resetState forgets the answers', b.val('quizState[1019].done'), false);
    R.ok('reset', '?resetState is stripped from the URL', !/resetState/.test(b.val('location.search')));
    b.close();
  }
  /* ── the document stays small: a full 01 walk with retries ── */
  if (want('size')) {
    const a = await boot('01');
    a.exec("__drive.walk({}, { plan: 'retry' }); flushResumeSave();");
    const st = a.state() || {};
    const size = JSON.stringify(st).length;
    R.ok('size', 'a full 01 document is small (' + size + ' bytes)', size > 0 && size < 20000);
    R.eq('size', 'it holds the hand-built screens', Object.keys((st.payload && st.payload.mu) || {}).sort(), ['flip', 'hub', 'sc', 'vid']);
    a.close();
  }
  R.done();
})().catch(e => { console.error(e); process.exitCode = 2; });
