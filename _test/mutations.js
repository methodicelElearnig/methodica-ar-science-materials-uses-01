/* ═══════════════════ mutations - methodica-ar-science-materials-uses-01 ═══════════════════
   NOT DEPLOYED. Negative tests (ADDING-REPORTING-AND-RESUME §10.4): each mutation breaks ONE thing
   in the real source, runs the suite that should notice, and requires it to FAIL with the expected
   tag. Every file is restored byte for byte afterwards (also on a crash).

     NODE_PATH=%LOCALAPPDATA%/lomda-test-tf/node_modules node _test/mutations.js

   The runner is methodica-science-temp-volume-01's; the list is this unit's (2026-11-29). */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const C1 = 'methodica-ar-science-materials-uses-01-';

const M = [
  /* ── reporting ── */
  { name: 'engine answers never reported', file: 'unit-js/70-platform.js',
    from: "  xapiAnswered(m[0], m[1], correct, isLast, quizAnswerSpec(q, st));", to: '',
    run: ['verify-report.js', 'walk'], env: { COMPS: '03' }, expect: '[03:right]' },
  { name: 'the quizCheck hook removed', file: 'unit-js/quiz-engine.js',
    from: "    try { onQuizAnswered(screen, q, st, correct); }", to: "    try { void 0; }",
    run: ['verify-report.js', 'walk'], env: { COMPS: '05' }, expect: '[05:right]' },
  { name: 'the item hook removed from goTo', file: 'unit-js/engine.js',
    from: "  if (typeof xapiOnScreen === 'function') { try { xapiOnScreen(n); }", to: "  if (false) { try { xapiOnScreen(n); }",
    run: ['verify-report.js', 'walk'], env: { COMPS: '01' }, expect: '[01:right]' },
  { name: 'a statement row reports the opposite boolean', file: 'unit-js/70-platform.js',
    from: "function _stmtBool(v) { return v === 'true' || v === 'yes'; }", to: "function _stmtBool(v) { return v !== 'true' && v !== 'yes'; }",
    run: ['verify-report.js', 'walk'], env: { COMPS: '07' }, expect: '001/q1 response = Kata pattern' },
  { name: 'a statement question reports one row only', file: C1 + '02/script.js',
    from: "  1021: [['001', 'q3'], ['001', 'q4']]", to: "  1021: [['001', 'q3']]",
    run: ['verify-metadata.js'], expect: 'every catalogue question mapped exactly once' },
  { name: 'a dropdown reports its value, not its index', file: 'unit-js/70-platform.js',
    from: "return { choices: vals[0] ? [q.blanks[0].pool.indexOf(vals[0])] : [] };", to: "return { choices: vals[0] ? [q.blanks[0].pool.indexOf(vals[0]) + 1] : [] };",
    run: ['verify-report.js', 'walk'], env: { COMPS: '06' }, expect: '001/q4 response = Kata pattern' },
  { name: 'the drag reports the slots backwards', file: 'unit-js/70-platform.js',
    from: ".filter(function (t) { return typeof t === 'number'; }) };", to: ".filter(function (t) { return typeof t === 'number'; }).reverse() };",
    run: ['verify-report.js', 'walk'], env: { COMPS: '03' }, expect: '002/q2 response = Kata pattern' },
  { name: 'a hotspot question loses its option ids', file: C1 + '01/script.js',
    from: "  7: ['rubber', 'silicone', 'fabric'],", to: "  7: ['silicone', 'rubber', 'fabric'],",
    run: ['verify-metadata.js'], expect: '7 key = correctAnswers' },
  { name: 'the lines report the tests in screen order', file: C1 + '06/script.js',
    from: "var XAPI_LN_TARGETS = ['wear', 'energy', 'water'];", to: "var XAPI_LN_TARGETS = ['energy', 'wear', 'water'];",
    run: ['verify-report.js', 'walk'], env: { COMPS: '06' }, expect: '001/q2 response = Kata pattern' },
  { name: 'the line matching never reported', file: 'unit-js/unit.js',
    from: "    try { onLineAnswered(Object.assign({}, muLn.map), all, all || muLn.tries >= MU_LN_MAX); }", to: "    try { void 0; }",
    run: ['verify-report.js', 'walk'], env: { COMPS: '06' }, expect: '001/q2 answered.last once' },
  { name: 'two questions swapped in the map', file: C1 + '03/script.js',
    from: "  1025: ['001', 'q1'],\n  1026: ['001', 'q2'],", to: "  1025: ['001', 'q2'],\n  1026: ['001', 'q1'],",
    run: ['verify-metadata.js'], expect: 'FAIL' },
  { name: 'an option order drifts from the catalogue', file: 'unit-js/questions.js',
    from: "options: [ { id: 'a', html: 'مروة' }, { id: 'b', html: 'أمجد' }", to: "options: [ { id: 'b', html: 'أمجد' }, { id: 'a', html: 'مروة' }",
    run: ['verify-metadata.js'], expect: 'FAIL' },
  { name: 'the 02 pass line moved', file: C1 + '02/script.js',
    from: 'var PART_PASS = { need: 3,', to: 'var PART_PASS = { need: 2,',
    run: ['verify-report.js', 'pass'], expect: '[02:pass2]' },
  { name: 'the item reports all-right instead of the gate', file: 'unit-js/70-platform.js',
    from: "    if (_itemIsPartSet(item)) return partResult();", to: '',
    run: ['verify-report.js', 'pass'], expect: ':pass3] the item result' },
  { name: 'the 03 stop removed', file: C1 + '03/script.js',
    from: 'var XAPI_STOP = { at: 15,', to: 'var XAPI_STOP_OFF = { at: 15,',
    run: ['verify-report.js', 'stop'], expect: '[03:stop-one]' },
  { name: 'a video no longer opts in', file: C1 + '01/index.html',
    from: ' data-xapi-report="001"', to: '',
    run: ['verify-report.js', 'video'], expect: '[01:video]' },
  { name: 'the hint hook removed', file: 'unit-js/quiz-engine.js',
    from: "    try { onQuizHint(screen); }", to: "    try { void 0; }",
    run: ['verify-report.js', 'hint'], expect: ':hint]' },
  { name: 'the component id drifts', file: C1 + '05/script.js',
    from: "var XAPI_COMP_SLUG     = 'methodica-ar-science-materials-uses-01-05';", to: "var XAPI_COMP_SLUG     = 'methodica-ar-science-materials-uses-01-5';",
    run: ['verify-metadata.js'], expect: 'XAPI_COMP_ID = metadata id' },

  /* ── resume (2026-11-29) ── */
  { name: 'the embedded questions not repainted', file: 'unit-js/70-platform.js',
    from: "    emb.forEach(function (x) { paintQuestion(x.screen, x); });", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'ss-retry' }, expect: '[ss-retry]' },
  { name: 'a statement row repainted unpicked', file: 'unit-js/70-platform.js',
    from: "        p.classList.toggle('selected', p.dataset.val === vals[i]);", to: "        p.classList.remove('selected');",
    run: ['resume-flow.js'], env: { TAGS: 'stmt-pending' }, expect: '[stmt-pending]' },
  { name: 'the drag retry look not repainted', file: 'unit-js/70-platform.js',
    from: "        quizMarkRetry(n, q);\n        quizShowFeedback(n, 'wrong', _retryTitle(q, partial));", to: "        quizShowFeedback(n, 'wrong', _retryTitle(q, partial));",
    run: ['resume-flow.js'], env: { TAGS: 'dnd-retry' }, expect: '[dnd-retry]' },
  { name: 'the video gate not saved', file: 'unit-js/70-platform.js',
    from: "  if (_muHere('vid')) mu.vid = _copy(MU_VID);", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'video-gate' }, expect: '[video-gate]' },
  { name: 'the revealed scratch cards not repainted', file: 'unit-js/70-platform.js',
    from: "  if (n === 4) paintScratch();", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'scratch-part' }, expect: '[scratch-part]' },
  { name: 'the flip gate not restored', file: 'unit-js/70-platform.js',
    from: "  if (mu.flip && _muHere('flip')) _refill(mcFlipState.flipped, _bools(mu.flip));", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'flip-all' }, expect: '[flip-all]' },
  { name: 'the finished lines not repainted', file: 'unit-js/70-platform.js',
    from: "  if (n === 24) paintLines();", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'lines-wrong' }, expect: '[lines-wrong]' },
  { name: 'the s20 text not saved', file: 'unit-js/70-platform.js',
    from: "  if (_muHere('open')) { var ta = document.getElementById('s20-answer'); if (ta) mu.open = ta.value; }", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'open-text' }, expect: '[open-text]' },
  { name: 'the answer toggle side forgotten', file: 'unit-js/70-platform.js',
    from: "    if (st.tgl === 'answer' && tb) { tb.click(); st.tgl = 'answer'; }", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'dnd-final-mine' }, expect: '[dnd-final-mine]' },
  { name: 'the ended button re-enabled after a reload', file: 'unit-js/20-xapi.js',
    from: "  var btn = typeof lastScreenButton === 'function' ? lastScreenButton() : null;", to: '  var btn = null;',
    run: ['resume-flow.js'], env: { TAGS: 'ended' }, expect: '[ended]' },
  { name: 'a scroll re-opens the end button', file: 'unit-js/unit.js',
    from: "  if (typeof restoreEndedButton === 'function' && currentScreen === n) { try { restoreEndedButton(); } catch (e) {} }", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'ended-scroll-05' }, expect: '[ended-scroll-05]' },
  { name: 'a failed read does not close the writes', file: 'unit-js/40-resume.js',
    from: 'if (_resumeReadFailed) {', to: 'if (false) {',
    run: ['write-guard.js'], expect: 'FAIL' },
  { name: 'the -l preload dropped from a page', file: C1 + '03/index.html',
    from: '<link rel="preload" as="script" fetchpriority="high" href="https://lomdot.education.gov.il/metodica/720active/common/xapi-720-l.js">', to: '',
    run: ['write-guard.js'], expect: 'FAIL' },
];
const originals = {};
function restore() { Object.keys(originals).forEach(f => fs.writeFileSync(path.join(ROOT, f), originals[f])); }
process.on('exit', restore);
process.on('SIGINT', () => { restore(); process.exit(2); });

let pass = 0, fail = 0;
for (const m of M) {
  const f = path.join(ROOT, m.file);
  const src = originals[m.file] || fs.readFileSync(f);
  originals[m.file] = src;
  const text = src.toString('utf8');
  if (text.split(m.from).length !== 2) { console.log('  BROKEN  ' + m.name + ': anchor not found once in ' + m.file); fail++; continue; }
  fs.writeFileSync(f, text.replace(m.from, m.to));
  const r = spawnSync(process.execPath, [path.join(__dirname, m.run[0])].concat(m.run.slice(1)), {
    cwd: ROOT, env: Object.assign({}, process.env, m.env || {}), encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  fs.writeFileSync(f, src);
  const out = (r.stdout || '') + (r.stderr || '');
  const caught = r.status !== 0 && out.includes(m.expect);
  if (caught) { pass++; console.log('  caught  ' + m.name); }
  else { fail++; console.log('  MISSED  ' + m.name + ' (exit ' + r.status + ')'); }
}
restore();
console.log('\nmutations: ' + pass + ' caught, ' + fail + ' missed');
process.exitCode = fail ? 1 : 0;
