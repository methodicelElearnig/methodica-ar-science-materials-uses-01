/* ═══════════════════ the scripted learner - methodica-ar-science-materials-uses-01 ═══════════════════
   NOT DEPLOYED. Injected into a booted page (harness.js exec) as a string. It answers through the
   page's OWN handlers only and moves on with each screen's own forward control, so the platform
   hooks fire exactly as they do for a learner. Written for this unit on
   methodica-science-temp-volume-01/_test/drive.js:
     - engine questions: quizSelect (options and chart hotspots), the dropdown <select> + its change,
       quizStatementPick (statement pills), quizDndPick / quizDndDrop (the order slots);
     - an EMBEDDED question (scroll screens) is checked with its own button's handler, cmEmbedCheck;
       a question on its own screen with quizCheck;
     - 06 s24's line matching: muLnPick (property, then test) and muLnCheck;
     - the gates: the s0 / s9 videos end (their 'ended' event), the s4 scratch cards are revealed
       (muScratchReveal), the s5 hub's three tests are opened (muHubOpen) and answered, the s10 cards
       flip (mcFlip), the s20 box gets text.

     window.__drive.answer(n, mode)   mode: 'right' | 'wrong' | 'wrong2' (a second, different wrong)
     window.__drive.solve(n, plan)    plan: 'right' | 'retry' (wrong, then right) | 'wrong' (wrong
                                      until the attempts run out) | 'skip' (leave it unanswered)
     window.__drive.lines(plan)       06's line matching: 'right' | 'wrong' | 'skip'
     window.__drive.screen(plans, o)  everything the ACTIVE screen asks for (gates, questions)
     window.__drive.forward()         the active screen's own forward control
     window.__drive.walk(plans, opts) from the current screen to the end of the component:
                                      plans[n] = the plan for question n (default opts.plan),
                                      plans.L41 = the line matching's
   ═══════════════════════════════════════════════════════════════════ */
module.exports = String.raw`
(function () {
  var D = window.__drive = {};
  var Q = function (n) { return QUESTIONS.find(function (x) { return x.screen === n; }); };
  var sec = function (n) { return document.getElementById('q' + n); };
  var ids = function (q) { return (q.options && q.options.length) ? q.options.map(function (o) { return o.id; })
    : Array.prototype.slice.call(sec(q.screen).querySelectorAll('.scq-opt')).map(function (o) { return o.dataset.id; }); };
  var opt = function (n, id) { return sec(n).querySelector('.scq-opt[data-id="' + id + '"]'); };

  D.answer = function (n, mode) {
    var q = Q(n), st = quizState[n];
    if (q.type === 'single') {
      var wrongs = ids(q).filter(function (id) { return id !== q.correct; });
      quizSelect(n, opt(n, mode === 'right' ? q.correct : (mode === 'wrong2' ? (wrongs[1] || wrongs[0]) : wrongs[0])));
    } else if (q.type === 'multi') {
      var key = q.correctSet || [];
      var others = ids(q).filter(function (id) { return key.indexOf(id) === -1; });
      var want = mode === 'right' ? key : (mode === 'wrong2' ? [others[1] || others[0]] : [key[0], others[0]]);
      sec(n).querySelectorAll('.scq-opt.selected').forEach(function (o) {
        if (want.indexOf(o.dataset.id) === -1 && !o.classList.contains('correct')) quizSelect(n, o);
      });
      want.forEach(function (id) { var o = opt(n, id); if (o && !o.classList.contains('selected')) quizSelect(n, o); });
    } else if (q.type === 'dropdown') {
      Array.prototype.slice.call(sec(n).querySelectorAll('.dd-select')).forEach(function (s, i) {
        var b = q.blanks[i];
        if (s.disabled) return;   /* a blank the retry kept as right */
        var o = b.pool.filter(function (v) { return v !== b.correct; });
        s.value = mode === 'right' ? b.correct : (mode === 'wrong2' ? (o[1] || o[0]) : o[0]);
        s.dispatchEvent(new Event('change', { bubbles: true }));
      });
    } else if (q.type === 'statement') {
      sec(n).querySelectorAll('.stmt-row').forEach(function (row, i) {
        var right = q.statements[i].correct;
        var pills = Array.prototype.slice.call(row.querySelectorAll('.stmt-pill'));
        var p = pills.filter(function (x) { return mode === 'right' ? x.dataset.val === right : x.dataset.val !== right; })[0];
        if (p) quizStatementPick(n, i, p);
      });
    } else if (q.type === 'dnd') {
      /* empty the board the retry left, then drop: right = the key, wrong = every zone shifted by one */
      var T = q.tokens.length;
      q.zones.forEach(function (z, i) {
        var st2 = quizState[n];
        if (st2.drops && st2.drops[i] !== undefined && st2.drops[i] === z.correct && mode !== 'right') return;
        var t = mode === 'right' ? z.correct : (z.correct + (mode === 'wrong2' ? 2 : 1)) % T;
        quizDndPick(n, t); quizDndDrop(n, i);
      });
    }
    return st;
  };

  var check = function (n) { var q = Q(n); if (q.embedIn !== undefined) cmEmbedCheck(n); else quizCheck(n); };

  D.solve = function (n, plan) {
    var q = Q(n), st = quizState[n];
    if (!q || !st || st.done || plan === 'skip') return;
    if (plan === 'right') { D.answer(n, 'right'); check(n); return; }
    if (plan === 'retry') {
      D.answer(n, 'wrong'); check(n);
      if (!st.done) { D.answer(n, 'right'); check(n); }
      return;
    }
    var k = 0;
    while (!st.done && k < 5) { D.answer(n, k % 2 ? 'wrong2' : 'wrong'); check(n); k++; }
  };

  /* 06: the lines - property i to its test (right) or to the next one round (wrong) */
  D.lines = function (plan) {
    if (!document.getElementById('ln41') || muLn.done || plan === 'skip') return;
    [0, 1, 2].forEach(function (i) {
      var t = plan === 'right' ? MU_LN_KEY[i] : MU_LN_KEY[(i + 1) % 3];
      muLnPick('i', document.querySelector('#ln41 .mu-li[data-i="' + i + '"]'));
      muLnPick('t', document.querySelector('#ln41 .mu-lt[data-t="' + t + '"]'));
    });
    muLnCheck();
  };

  var planOf = function (plans, opts, n) { return plans[n] || opts.plan || 'right'; };

  D.screen = function (plans, opts) {
    plans = plans || {}; opts = opts || {};
    var n = currentScreen, sc = document.querySelector('.screen.active');
    var v = document.getElementById('s' + n + '-video');
    if (v && !MU_VID[n]) v.dispatchEvent(new Event('ended'));
    if (n === 4) document.querySelectorAll('#s4 .au-scratch').forEach(function (c) { muScratchReveal(c); });
    if (n === 10) document.querySelectorAll('#s10 .frc-card').forEach(function (c) { if (!mcFlipState.flipped[c.dataset.index]) mcFlip(c); });
    if (n === 20) { var ta = document.getElementById('s20-answer'); if (ta && !ta.value) { ta.value = 'בקבוק פלסטיק, כוס זכוכית, כף מתכת'; ta.dispatchEvent(new Event('input', { bubbles: true })); } }
    if (n === 5) {
      [6, 7, 8].forEach(function (k) {
        if (quizState[k] && quizState[k].done) return;
        if (plans[k] === 'skip') return;   /* left unopened: the learner stays on the hub */
        muHubOpen(k);
        D.solve(k, planOf(plans, opts, k));
        quizCheck(k);   /* a finished popup's button returns to the hub (nextScreen 5) */
      });
    }
    /* the questions of this screen: its own, then the embedded ones in section order; 06's lines
       sit between the first and the second embedded question */
    var own = Q(n);
    if (own && sec(n) && inPart(n)) D.solve(n, planOf(plans, opts, n));
    QUESTIONS.filter(function (q) { return q.embedIn === n; }).forEach(function (q, i) {
      if (n === 24 && i === 1) D.lines(plans.L41 || opts.plan || 'right');
      D.solve(q.screen, planOf(plans, opts, q.screen));
    });
    return n;
  };

  D.forward = function () {
    var n = currentScreen, q = Q(n), sc = document.querySelector('.screen.active');
    if (q && sec(n) && inPart(n)) { quizCheck(n); return; }      /* a finished question's button moves on */
    var b = Array.prototype.slice.call(sc.querySelectorAll('.btn-continue')).filter(function (x) { return !x.hidden; })[0];
    if (b) { if (!b.disabled) b.click(); } else goTo(n + 1);
  };

  D.walk = function (plans, opts) {
    plans = plans || {}; opts = opts || {};
    var guard = 0;
    while (guard++ < 60) {
      var n = currentScreen;
      D.screen(plans, opts);
      /* a question of this screen left unanswered on purpose ('skip'): stop here, before its button */
      var held = Object.keys(plans).some(function (k) {
        if (plans[k] !== 'skip') return false;
        var q = Q(Number(k)), st = quizState[Number(k)];
        if (!q || !st || st.done) return false;
        return q.screen === n || q.embedIn === n || (n === 5 && [6, 7, 8].indexOf(q.screen) !== -1);
      });
      if (held) return n;
      var before = currentScreen;
      D.forward();
      if (currentScreen === before) return currentScreen;   /* the component ended (or stopped), or a gate held */
    }
    return currentScreen;
  };
})();
`;
