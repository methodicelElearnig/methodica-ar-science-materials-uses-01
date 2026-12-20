#!/usr/bin/env node
/* ═══════════════════ verify-arabic - methodica-ar-science-materials-uses-01 ═══════════════════
   Checks of the Arabic twin (20.12.26; static part from methodica-ar-science-character-materials-01's):
   - no Hebrew character outside comments in the shipped code (pages, unit-js, unit-css, script.js);
     Hebrew needed by code is written as \u escapes, only where it never renders (the form's problem-type
     labels, the normalizer and the "note" regex);
   - every page is lang="ar" dir="rtl";
   - the Arabic identity everywhere: no Hebrew-unit slug, storage key or /720active/science/ prefix;
   - the Arabic media of component 01 (narration, two clips, three test photos) differ from the Hebrew bytes
     when the Hebrew repo sits beside this one (skipped otherwise), and Calibri as the body font;
   - metadata: languages Arabic, ids under /720/ar/, no Arab sector added by us (MOE adds them, 25.11);
   - DOM: each component booted through the real loader (harness.js): no Hebrew in any text node or in
     aria-label / title / alt / placeholder / data-label / value of the WHOLE page (the script-built quiz
     screens included), and the 'initialized' statement carries the Arabic component id.
   Run from the unit root: node _test/verify-arabic.js   (NODE_PATH as in README.md) */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const H = require('./harness');
const ROOT = path.join(__dirname, '..');
const SLUG = 'methodica-ar-science-materials-uses-01';
const PREFIX = 'https://lomdot.education.gov.il/metodica/720/ar/science/materials-uses/01/';
const HEB = /[\u0590-\u05ff]/;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } };

function stripJs(src, css) {
  let out = '', i = 0, q = null;
  while (i < src.length) {
    const c = src[i];
    if (q) { out += c; if (c === '\\') { out += src[i + 1] || ''; i += 2; continue; } if (c === q) q = null; i++; continue; }
    if (c === '"' || c === "'" || (c === '`' && !css)) { q = c; out += c; i++; continue; }
    if (src.startsWith('/*', i)) { let j = src.indexOf('*/', i + 2); j = j < 0 ? src.length : j + 2; out += src.slice(i, j).replace(/[^\n]/g, ''); i = j; continue; }
    if (!css && src.startsWith('//', i) && src[i - 1] !== ':') { const j = src.indexOf('\n', i); i = j < 0 ? src.length : j; continue; }
    out += c; i++;
  }
  return out;
}
const stripHtml = (s) => s.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ''))
  .replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/g, (m, a, b, c) => a + stripJs(b) + c);

(async () => {
  const comps = fs.readdirSync(ROOT).filter((d) => new RegExp('^' + SLUG + '-0\\d$').test(d)).sort();
  ok(comps.length === 7, 'seven component folders ' + SLUG + '-0N (found ' + comps.length + ')');
  const files = ['index.html'];
  for (const c of comps) files.push(c + '/index.html', c + '/script.js');
  for (const f of fs.readdirSync(path.join(ROOT, 'unit-js'))) if (f.endsWith('.js')) files.push('unit-js/' + f);
  files.push('unit-css/styles.css');

  for (const f of files) {
    const src = fs.readFileSync(path.join(ROOT, f), 'utf8');
    const body = f.endsWith('.html') ? stripHtml(src) : stripJs(src, f.endsWith('.css'));
    const bad = body.split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => HEB.test(l));
    ok(bad.length === 0, f + ': Hebrew outside comments at line(s) ' + bad.map((b) => b[0]).join(', '));
    ok(!/methodica-science-materials-uses-01|methodica_science_materials_uses_01|720active\/science\//.test(body),
      f + ': carries the Hebrew unit slug, storage key or id prefix');
    if (f.endsWith('.html')) ok(/<html lang="ar" dir="rtl">/.test(src), f + ': <html lang="ar" dir="rtl">');
  }
  /* Hebrew written as \u05xx escapes reaches the page too (ar twins, live round 26.11). Allowed only where it
     never renders: the normalizer, the "note" lead regex, the Hebrew labels sent to the shared report form. */
  const ESC = /\\u05[0-9a-fA-F]{2}/;
  const ESC_OK = [/s\.replace\(_XAPI_BIDI/, /const lead = /, /body\.append\('entry\.1179822443'/,
    /const strip = /, /match\(\/\^\(\[\\u05d0-\\u05ea\\u0621-\\u064a\]/, /\/\^\[\\u05d0-\\u05ea\\u0621-\\u064a\]\\u0640\?\\\.\\s\/\.test/];   /* + the input filter and the hanging-indent letter regexes (character ranges) */
  for (const f of files) {
    fs.readFileSync(path.join(ROOT, f), 'utf8').split('\n').forEach((l, i) => {
      if (ESC.test(l)) ok(ESC_OK.some((r) => r.test(l)), f + ':' + (i + 1) + ': Hebrew as \\u escapes outside the allowed places');
    });
  }
  const id = fs.readFileSync(path.join(ROOT, 'unit-js/10-identity.js'), 'utf8');
  ok(id.includes("XAPI_ID_PREFIX = '" + PREFIX + "'"), '10-identity XAPI_ID_PREFIX = ' + PREFIX);
  ok(id.includes("XAPI_UNIT_ID = '" + SLUG + "'"), '10-identity XAPI_UNIT_ID = ' + SLUG);

  /* Arabic media: these files carry speech or text, so they must not be the Hebrew bytes. */
  const HE_REPO = path.join(ROOT, '..', '..', '..', 'methodica-science-materials-uses-01', 'git-repo', 'methodica-science-materials-uses-01');
  const md5 = (p) => crypto.createHash('md5').update(fs.readFileSync(p)).digest('hex');
  const AR_MEDIA = ['01/assets/audio/narration-s0.mp3', '01/assets/audio/narration-s1.mp3', '01/assets/audio/narration-s2.mp3',
    '01/assets/audio/narration-s6.mp3', '01/assets/audio/narration-s7.mp3', '01/assets/audio/narration-s8.mp3',
    '01/assets/audio/narration-s9.mp3', '05/assets/audio/narration-s22.mp3', '07/assets/audio/narration-s27.mp3',
    '01/assets/video/yarden-pads.mp4', '01/assets/video/yarden-thinking.mp4',
    '01/assets/img/test-density.jpg', '01/assets/img/test-elasticity.jpg', '01/assets/img/test-strength.jpg'];
  if (fs.existsSync(HE_REPO)) {
    for (const m of AR_MEDIA) {
      const a = path.join(ROOT, SLUG + '-' + m), h = path.join(HE_REPO, 'methodica-science-materials-uses-01-' + m);
      ok(fs.existsSync(a) && fs.existsSync(h) && md5(a) !== md5(h), 'Arabic media differs from the Hebrew bytes: ' + m);
    }
  } else console.log('NOTE the Hebrew repo is not beside this one: the media comparison is skipped');

  const css = fs.readFileSync(path.join(ROOT, 'unit-css/styles.css'), 'utf8');
  ok(/font-family:\s*Calibri, Carlito/.test(css) && !/font-family:\s*'Assistant'/.test(css), 'styles.css: Calibri, no Assistant');

  const mdir = path.join(ROOT, 'metadata');
  const unit = JSON.parse(fs.readFileSync(path.join(mdir, SLUG + '_unit.json'), 'utf8'));
  ok(unit.id === SLUG, '_unit.json id = ' + SLUG);
  ok(!(unit.targetSectors || []).some((s) => /arab|druze|bedouin/.test(s)), '_unit.json: no Arab sector added by us (MOE adds them)');
  for (const c of comps) {
    const m = JSON.parse(fs.readFileSync(path.join(mdir, c + '.json'), 'utf8'));
    ok(m.id === PREFIX + c + '/', c + '.json id');
    ok(m.learningUnitId === SLUG, c + '.json learningUnitId');
    ok(JSON.stringify(m.languages) === '["Arabic"]', c + '.json languages Arabic');
    const ids = JSON.stringify(m).match(/https:\/\/lomdot[^"]*/g) || [];
    ok(ids.every((u) => u.startsWith(PREFIX + SLUG + '-0')), c + '.json: every id under ' + PREFIX + SLUG + '-0N/');
    const learner = JSON.stringify([m.title, (m.subContent || []).map((it) => [it.title, (it.questions || []).map((q) => [q.questionText, q.answers, q.correctAnswers, q.correctXapiResponsesPattern])])]);
    ok(!HEB.test(learner), c + '.json: no Hebrew in titles, questions, answers, patterns');
  }

  /* DOM: the whole booted page, every screen (hidden ones too) */
  const ATTRS = ['aria-label', 'title', 'alt', 'placeholder', 'data-label', 'value'];
  for (const c of H.COMPONENTS) {
    const p = H.boot(c);
    await p.ready;
    const hits = p.json('(function () {' +
      '  var out = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);' +
      '  var heb = /[\\u0590-\\u05ff]/;' +
      '  while (w.nextNode()) { var n = w.currentNode, pe = n.parentElement;' +
      '    if (pe && /^(SCRIPT|STYLE)$/.test(pe.tagName)) continue;' +
      '    if (heb.test(n.nodeValue)) out.push(n.nodeValue.trim().slice(0, 60)); }' +
      '  [].forEach.call(document.querySelectorAll("*"), function (e) {' +
      '    ' + JSON.stringify(ATTRS) + '.forEach(function (a) { var v = e.getAttribute(a); if (v && heb.test(v)) out.push(a + "=" + v.slice(0, 60)); }); });' +
      '  if (heb.test(document.title)) out.push("title=" + document.title);' +
      '  return out; })()');
    ok(hits.length === 0, c + ': Hebrew in the booted page: ' + hits.slice(0, 4).join(' | '));
    /* the stub logs the verb and the component folder; the library builds the object id from window.METADATA.id */
    const S = p.stmts();
    ok(S[0] && S[0].verb === 'initialized' && S[0].part === H.PART_DIR(c), c + ': initialized from the Arabic folder (' + JSON.stringify(S[0] && [S[0].verb, S[0].part]) + ')');
    ok(p.val('window.METADATA && window.METADATA.id') === PREFIX + H.PART_DIR(c) + '/', c + ': window.METADATA.id = the Arabic component id');
    p.close();
  }
  console.log('verify-arabic: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
