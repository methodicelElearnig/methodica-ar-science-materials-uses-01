/* Arabic twin (20.12.2026): methodica-ar-science-materials-uses-01, from the Hebrew unit's kata-rounds/2026-11-29/make-rounds.js.
   Writes the live Kata round files for methodica-ar-science-materials-uses-01 (the unit's _test/kata-probe.mjs, a copy of
   Tools/kata-rounds/live-round.mjs). The learner is the unit's own _test/drive.js (page handlers only), embedded as base64.
   Written on methodica-science-temp-volume-01's kata-rounds/2026-11-26/make-rounds.js.
     node make-rounds.js   -> rounds/*.txt, rounds-slow4g/*.txt
   Kept in the repo (_test/kata-rounds/, not deployed); played 20.12.2026 from ../../kata-rounds/2026-12-20/ (results there).
   Run one: node _test/kata-probe.mjs _test/kata-rounds/rounds/<r>.txt <out.json>   (a NEW # student id per re-run) */
'use strict';
const fs = require('fs');
const path = require('path');
const DRIVE = require('../drive.js');
const B64 = Buffer.from(DRIVE, 'utf8').toString('base64');
const LOAD = `eval(decodeURIComponent(escape(atob("${B64}"))))`;
const BASE = 'https://lomdot.education.gov.il/metodica/720/ar/science/materials-uses/01/methodica-ar-science-materials-uses-01-';
const DAY = '1220';
const OUT = path.join(__dirname, 'rounds');
fs.mkdirSync(OUT, { recursive: true });

/* the end checks every round shares: nothing new after a reload, the ended button stays shut */
const END = (screen, btn) => [`@expect currentScreen === ${screen} && ${btn || 'lastScreenButton()'}.disabled === true`, '@mark', '@reload', '@nonew',
  `@expect currentScreen === ${screen} && ${btn || 'lastScreenButton()'}.disabled === true`];
const walk = (plans, plan) => `window.__t = __drive.walk(${JSON.stringify(plans || {})}, { plan: ${JSON.stringify(plan || 'right')} })`;
/* MOE checker ("multi-select: the click order must not change the response"): the key clicked in REVERSE order */
const REV = (n, embedded) => `(function () { var q = QUESTIONS.find(function (x) { return x.screen === ${n}; }); ` +
  `q.correctSet.slice().reverse().forEach(function (id) { quizSelect(${n}, document.querySelector('#q${n} .scq-opt[data-id="' + id + '"]')); }); ` +
  `${embedded ? 'cmEmbedCheck' : 'quizCheck'}(${n}); })()`;
/* a real play / pause of 01's s0 clip: the opted-in video reports played / paused on item 001 */
const VIDEO = [`(async function () { var v = document.getElementById('s0-video'); v.muted = true; await v.play(); })()`, '@wait 1500',
  `document.getElementById('s0-video').pause()`, '@wait 800'];

const R = {
  /* 01: no promise - success true with its score (5 graded questions). The s3 multi in reverse order. A reload at the
     hub with one test answered, one open. */
  '01-RIGHT': { c: '01', expect: 'true 1', steps: ['@expect currentScreen === 0', LOAD, ...VIDEO, walk({ 3: 'skip' }), '@wait 800',
    '@expect currentScreen === 3', REV(3, false), walk({ 7: 'skip', 8: 'skip' }), '@wait 1200', '@expect currentScreen === 5 && quizState[6].done === true',
    '@mark', '@reload', '@nonew', '@expect currentScreen === 5 && quizState[6].done === true && quizState[7].done === false && MU_SC.revealed.every(Boolean)',
    LOAD, walk(), '@wait 1500', ...END(11)] },
  '01-WRONG': { c: '01', expect: 'true 0', steps: [LOAD, walk({}, 'wrong'), '@wait 1500', ...END(11)] },
  /* 02: 3 of 4 sections. 1020 (multi) in reverse order; a reload in the scroll with 1022 open */
  '02-RIGHT': { c: '02', expect: 'true 1', steps: ['@expect currentScreen === 12', LOAD, 'goTo(13)', '@wait 500', `__drive.solve(1019, 'right')`, REV(1020, true),
    walk({ 1022: 'skip' }), '@wait 1200', '@expect currentScreen === 13 && quizState[1021].done === true && quizState[1022].done === false',
    '@mark', '@reload', '@nonew', '@expect currentScreen === 13 && quizState[1020].done === true && quizState[1021].done === true',
    LOAD, walk(), '@wait 1500', ...END(13)] },
  '02-K': { c: '02', expect: 'true 0.75', steps: [LOAD, walk({ 1019: 'wrong' }), '@wait 1500', ...END(13)] },
  '02-K1': { c: '02', expect: 'false 0.5', steps: [LOAD, walk({ 1019: 'wrong', 1020: 'wrong' }), '@wait 1500', ...END(13)] },
  /* 03: all of 001 or the component ends at s15 */
  '03-RIGHT': { c: '03', expect: 'true 1', steps: [LOAD, walk(), '@wait 1500', ...END(17)] },
  '03-K1': { c: '03', expect: 'false 0.5', steps: [LOAD, walk({ 1026: 'wrong' }), '@wait 1500', ...END(15, 'stopButton()')] },
  '03-STOP': { c: '03', expect: 'false 0', steps: [LOAD, walk({}, 'wrong'), '@wait 1500', ...END(15, 'stopButton()')] },
  /* 04: no question - success true, no score; the s20 text across a reload */
  '04-RIGHT': { c: '04', expect: 'true', steps: [LOAD, 'goTo(19); goTo(20)', `(function () { var t = document.getElementById('s20-answer'); t.value = 'زجاجة بلاستيكية'; t.dispatchEvent(new Event('input', { bubbles: true })); })()`,
    'flushResumeSave()', '@wait 1500', '@mark', '@reload', '@nonew', `@expect currentScreen === 20 && document.getElementById('s20-answer').value === 'زجاجة بلاستيكية' && document.getElementById('s20-continue').disabled === false`,
    LOAD, walk(), '@wait 1500', ...END(20)] },
  /* 05: 60 % of 2 */
  '05-RIGHT': { c: '05', expect: 'true 1', steps: [LOAD, walk(), '@wait 1500', ...END(22)] },
  '05-K1': { c: '05', expect: 'false 0.5', steps: [LOAD, walk({ 1036: 'wrong' }), '@wait 1500', ...END(22)] },
  /* 06 / 07: 3 of 4. 1040 (multi) in reverse order */
  '06-RIGHT': { c: '06', expect: 'true 1', steps: [LOAD, 'goTo(24)', '@wait 500', REV(1040, true), walk(), '@wait 1500', ...END(25)] },
  '06-K': { c: '06', expect: 'true 0.75', steps: [LOAD, walk({ 1042: 'wrong' }), '@wait 1500', ...END(25)] },
  '06-K1': { c: '06', expect: 'false 0.5', steps: [LOAD, walk({ L41: 'wrong', 1042: 'wrong' }), '@wait 1500', ...END(25)] },
  '07-RIGHT': { c: '07', expect: 'true 1', steps: [LOAD, walk(), '@wait 1500', ...END(28)] },
  '07-K': { c: '07', expect: 'true 0.75', steps: [LOAD, walk({ 1047: 'wrong' }), '@wait 1500', ...END(28)] },
  '07-K1': { c: '07', expect: 'false 0.5', steps: [LOAD, walk({ 1047: 'wrong', 1049: 'wrong' }), '@wait 1500', ...END(28)] },
};
Object.keys(R).forEach(k => {
  const r = R[k];
  const body = [`# comp ${BASE}${r.c}/`, `# student VADIM-QA-SMU01-AR${r.c}-${k.split('-').slice(1).join('')}-${DAY}`, `# expect ${r.expect}`,
    '# the learner is _test/drive.js of the unit (page handlers only)', ...r.steps].join('\n') + '\n';
  fs.writeFileSync(path.join(OUT, `smu01-${k}.txt`), body);
});

/* Slow 4G, cache off: the heaviest component (01: the landing clip) - work to the hub, answer one test, reload: the
   restore happens behind the cover; and 02 (the scroll) with a first wrong try on its retry */
const LOOK = `window.__look = function () { var sc = document.querySelector('.screen.active'); if (!sc) return ''; var o = []; sc.querySelectorAll('.scq-opt, .dd-select, .stmt-pill, .mu-test, .au-scratch, button, .quiz-feedbox').forEach(function (e) { o.push((e.id || String(e.className.baseVal != null ? e.className.baseVal : e.className).split(' ')[0]) + ':' + (e.className.baseVal != null ? e.className.baseVal : e.className) + ':' + (e.disabled ? 'off' : 'on')); }); return currentScreen + '|' + o.join(';'); }`;
const S = {
  '01-SLOW4G': { c: '01', steps: ['@expect currentScreen === 0', LOAD, LOOK, walk({ 7: 'skip', 8: 'skip' }), '@expect currentScreen === 5 && quizState[6].done === true',
    `sessionStorage.setItem('smu01snap', __look())`, '@wait 8000', '@mark', '@reload', '@expect currentScreen === 5', LOOK,
    `@expect __look() === sessionStorage.getItem('smu01snap')`, '@nonew'] },
  '02-SLOW4G': { c: '02', steps: ['@expect currentScreen === 12', LOAD, LOOK, 'goTo(13)', '@wait 500', `__drive.answer(1019, 'wrong'); cmEmbedCheck(1019)`,
    `sessionStorage.setItem('smu01snap', __look())`, '@wait 8000', '@mark', '@reload', '@expect currentScreen === 13', LOOK,
    `@expect __look() === sessionStorage.getItem('smu01snap')`, `@expect document.getElementById('q1019-check').disabled === true`, '@nonew'] },
};
const OUT4 = path.join(__dirname, 'rounds-slow4g');
fs.mkdirSync(OUT4, { recursive: true });
Object.keys(S).forEach(k => {
  const r = S[k];
  const body = [`# comp ${BASE}${r.c}/`, `# student VADIM-QA-SMU01-AR${r.c}-S4G-${DAY}`, '# expect none', '# net slow4g',
    '# Slow 4G, cache off: first launch, work part-way, reload: the restore happens behind the cover', ...r.steps].join('\n') + '\n';
  fs.writeFileSync(path.join(OUT4, `smu01-${k}.txt`), body);
});
console.log(Object.keys(R).length + ' rounds, ' + Object.keys(S).length + ' slow4g rounds');
