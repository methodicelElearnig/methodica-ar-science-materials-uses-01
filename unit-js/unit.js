'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-science-materials-uses-01 - unit behaviour (יעד 15: שיקולים בבחירת חומר - SCIENCE).
   Kickoff 23.11.26. Shared layer = materials-climate-01 (the newest QA'd science unit: engine.js,
   quiz-engine.js with the 10.11 engine fixes, styles.css minus its screen-scoped rules). Standing
   pieces that unit still lacked are taken from their sources of truth:
     - THE speech bubble (Figma 3139:28942) = template-library _engine-proportion-03 decorateBubbles
       (air-uses-01 QA 09.11) + the photo "mouth" beak of materials-climate-02 (17.11), redrawn on it;
     - the glove-hand gesture (22.11) = air-uses-01 hand.svg;
     - scratch cards = air-uses-01 S13 (QA 03.11 / 10.11);
     - flip cards = template-library FlipCards (22.11).
   Screens are numbered ONCE across all seven components; window.PART_CONFIG bounds each range.
   KICKOFF.md = the map. Prefix `mu`.
   ═══════════════════════════════════════════════════════════════════ */

const TOTAL_SCREENS = 29;   /* raised as components land (KICKOFF.md screen map) */

/* ONE companion (Elad 23.11.26), taken from ~/Documents/monsters - colour still to be named.
   Component 01 has no companion (Yarden appears in photos only), so nothing paints yet. */
const CHARACTER_ASSETS = {};
const CHARACTER_HEAD_X = {};
window.lomdaState = window.lomdaState || {};
function muPaintCharacters(scope) {
  (scope || document).querySelectorAll('[data-char-pose]').forEach(el => {
    const want = CHARACTER_ASSETS[el.dataset.charPose] || CHARACTER_ASSETS.standing;
    if (want && el.getAttribute('src') !== want) el.setAttribute('src', want);
    el.dataset.headX = CHARACTER_HEAD_X[el.dataset.charPose] || 0.5;
  });
}

/* ─── per-screen entry ─────────────────────────────────────── */
let muLastScreen = null;
let muFresh = true;
function resetScreenState(n) {
  /* the DEV harness re-sends DEV_GOTO until the component answers - a fresh entry only when the screen changed */
  if (muFresh !== undefined && muLastScreen !== n && muLastScreen != null) { muReadLeave(muLastScreen); muVidLeave(muLastScreen); }
  muFresh = (muLastScreen !== n);
  muLastScreen = n;
  if (typeof quizResetScreenState === 'function') quizResetScreenState(n);
  if (typeof quizDdClose === 'function') quizDdClose();
  const sec = document.querySelector(`[data-screen="${n}"]`);
  if (MU_NARR[n]) { muReadEnsure(n); muReadEnter(n); }   /* every narrated screen (Elad 23.11) */
  switch (n) {
    /* -- component 01 - deck 3-16 -- */
    case 0: muVidEnter(0); break;                  /* deck 3: Yarden's video */
    case 4: muScratchEnter(); break;                /* deck 7-8: scratch cards */
    case 5: muHubEnter(); break;                    /* deck 9: the three tests hub */
    case 6: case 7: case 8: muHubVisit(n); break;   /* deck 10-12: the hub's popups */
  }
  /* Elad 23.11 (ds 6): NO tap-hint sprite on hotspot questions - the hotspots' own pulse is the only hint */
  switch (n) {
    case 9: muVidEnter(9); break;                  /* deck 13: Yarden's video */
    case 10: mcFlipEnter(); break;
    /* -- component 02 - deck 18-22 -- */
    case 12: muClipPlay(12); break;                 /* deck 18: the lifting monster */
    case 13: m2SSEnter(13); break;                  /* deck 19-22: one scroll, four embedded sections */
    /* -- component 03 - deck 24-29 -- */
    case 14: case 16: muClipPlay(n); break;         /* deck 24 / 27: transitions with the companion clip */
    case 15: case 17: m2SSEnter(n); if (n === 15) muBubblesRise(15); break;   /* deck 25-26 / 28-29: scroll screens; S15's four bubbles rise one after another (Elad 24.11) */
    /* -- component 04 - deck 31-33 -- */
    case 18: muClipPlay(18); break;                 /* deck 31: class-activity launch */
    case 20: muOpenGate(20); break;                 /* deck 33: open answer */
    /* -- component 05 - deck 35-37 -- */
    case 21: muClipPlay(21); break;                 /* deck 35: transition */
    case 22: m2SSEnter(22); break;                  /* deck 36-37: one scroll */
    /* -- component 06 - deck 39-44 (peak) -- */
    case 23: muClipPlay(23); break;                 /* deck 39: peak launch */
    case 24: m2SSEnter(24); muLnEnter(); break;     /* deck 40-43: the peak question, one scroll */
    /* -- component 07 - deck 46-51 (peak B) -- */
    case 26: muClipPlay(26); break;                 /* deck 46: peak launch */
    case 27: m2SSEnter(27); break;                  /* deck 47-50: the second peak question, one scroll */                  /* deck 14-15: flip cards (template FlipCards) */
    case 11: muBubblesRise(11); break;              /* deck 16: the three boxes float up */
  }
  if (sec) muPaintCharacters(sec);
  if (sec) requestAnimationFrame(() => { if (typeof decorateBubbles === 'function') decorateBubbles(sec); muHang(sec); });
}
/* STANDING (Elad 24.11 ds 27, [[720-section-hanging-indent]]): in a lettered section the second line starts under the TEXT,
   not under "א." - intro-func-03 if3Hang / air-uses auHang lifted as is. The probe sits in <body>, outside the scaled stage. */
function muHang(sec) {
  if (!sec) return;
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;top:-9999px;left:-9999px';
  document.body.appendChild(probe);
  sec.querySelectorAll('p').forEach(p => {
    if (p.dataset.hang) return;
    const m = p.textContent.trim().match(/^([\u05d0-\u05ea\u0621-\u064a]\u0640?)\.\s/);
    if (!m) return;
    const cs = getComputedStyle(p.querySelector('strong') || p);
    probe.style.font = cs.font;
    probe.textContent = m[0];
    const w = Math.round(probe.getBoundingClientRect().width);
    if (!w) return;
    p.dataset.hang = '1';
    p.style.paddingInlineStart = w + 'px';
    p.style.textIndent = -w + 'px';
    for (let q = p.nextElementSibling; q && q.tagName === 'P'; q = q.nextElementSibling) {
      const t = q.textContent.trim(), b = q.querySelector('strong'), bold = b && b.textContent.trim() === t;
      if (!bold || /^[\u05d0-\u05ea\u0621-\u064a]\u0640?\.\s/.test(t)) break;
      q.dataset.hang = '1';
      q.style.paddingInlineStart = w + 'px';
    }
  });
  probe.remove();
}

/* ═══════════════════════════════════════════════════════════════════
   THE speech bubble - Figma "Speech Bubbles" 3139:28942 (STANDING 10.11.26, Elad: "use only this
   from now on"). Lifted from template-library/_engine-proportion-03/unit-js/unit.js as is: radius 11,
   3px Subject/500 outline, beak 32.6 wide x 14.9 deep, mitred tip. Plus the photo-speaker branch of
   materials-climate-02 (Elad 17.11): `data-mouth="x%,y%"` of the photo box -> the beak comes FROM THE
   MOUTH (base on the bubble edge facing it, `data-tail-at` picks where, tip 5px short of the lips),
   drawn here with the same Figma radius / stroke / mitre.
   ═══════════════════════════════════════════════════════════════════ */
const BUBBLE_R = 11, BUBBLE_I = 1.5, BEAK_HALF = 16.3, BEAK_DEPTH = 14.9;
function bubblePathBottom(w, h, tx) {
  const r = BUBBLE_R, i = BUBBLE_I, td = BEAK_DEPTH, tw = BEAK_HALF;
  const cx = Math.min(w - r - tw - 2, Math.max(r + tw + 2, w * (isFinite(tx) ? tx : 0.5)));
  return `M ${i + r} ${i} H ${w - i - r} A ${r} ${r} 0 0 1 ${w - i} ${i + r}` +
    ` V ${h - i - r} A ${r} ${r} 0 0 1 ${w - i - r} ${h - i}` +
    ` H ${cx + tw} L ${cx} ${h - i + td} L ${cx - tw} ${h - i}` +
    ` H ${i + r} A ${r} ${r} 0 0 1 ${i} ${h - i - r}` +
    ` V ${i + r} A ${r} ${r} 0 0 1 ${i + r} ${i} Z`;
}
function bubblePathSideLeft(w, h) {
  const r = BUBBLE_R, i = BUBBLE_I, cy = h / 2, td = BEAK_DEPTH, th = BEAK_HALF;
  return `M ${i + r} ${i} H ${w - i - r} A ${r} ${r} 0 0 1 ${w - i} ${i + r}` +
    ` V ${h - i - r} A ${r} ${r} 0 0 1 ${w - i - r} ${h - i}` +
    ` H ${i + r} A ${r} ${r} 0 0 1 ${i} ${h - i - r}` +
    ` V ${cy + th} L ${i - td} ${cy} L ${i} ${cy - th}` +
    ` V ${i + r} A ${r} ${r} 0 0 1 ${i + r} ${i} Z`;
}
function bubblePathSideRight(w, h) {
  const r = BUBBLE_R, i = BUBBLE_I, cy = h / 2, td = BEAK_DEPTH, th = BEAK_HALF;
  return `M ${i + r} ${i} H ${w - i - r} A ${r} ${r} 0 0 1 ${w - i} ${i + r}` +
    ` V ${cy - th} L ${w - i + td} ${cy} L ${w - i} ${cy + th}` +
    ` V ${h - i - r} A ${r} ${r} 0 0 1 ${w - i - r} ${h - i}` +
    ` H ${i + r} A ${r} ${r} 0 0 1 ${i} ${h - i - r}` +
    ` V ${i + r} A ${r} ${r} 0 0 1 ${i + r} ${i} Z`;
}
/* the mouth beak: base centred at x = tx*w on the edge facing the mouth, tip 5px short of it */
function bubblePathMouth(w, h, tx, mx, my, maxLen) {
  const r = BUBBLE_R, i = BUBBLE_I, tw = BEAK_HALF;
  const top = my < 0;
  const cx = Math.min(w - r - tw - 2, Math.max(r + tw + 2, w * (isFinite(tx) ? tx : 0.5)));
  const by = top ? i : h - i, L = Math.hypot(mx - cx, my - by) || 1, k = Math.max(0, Math.min(L - 5, maxLen || Infinity)) / L;   /* data-beak caps the length (Elad 24.11 ds 15: the beak never covers a face) */
  const px = cx + (mx - cx) * k, py = by + (my - by) * k;
  return top
    ? `M ${i + r} ${i} H ${cx - tw} L ${px} ${py} L ${cx + tw} ${i} H ${w - i - r} A ${r} ${r} 0 0 1 ${w - i} ${i + r}` +
      ` V ${h - i - r} A ${r} ${r} 0 0 1 ${w - i - r} ${h - i} H ${i + r} A ${r} ${r} 0 0 1 ${i} ${h - i - r} V ${i + r} A ${r} ${r} 0 0 1 ${i + r} ${i} Z`
    : `M ${i + r} ${i} H ${w - i - r} A ${r} ${r} 0 0 1 ${w - i} ${i + r} V ${h - i - r} A ${r} ${r} 0 0 1 ${w - i - r} ${h - i}` +
      ` H ${cx + tw} L ${px} ${py} L ${cx - tw} ${h - i} H ${i + r} A ${r} ${r} 0 0 1 ${i} ${h - i - r} V ${i + r} A ${r} ${r} 0 0 1 ${i + r} ${i} Z`;
}

/* x of the companion's HEAD in layout px (offsets, so the stage scale never skews it) */
function cmHeadX(fig) {
  const hx = parseFloat(fig.dataset.headX);
  if (!isFinite(hx) || !fig.naturalWidth) return fig.offsetLeft + fig.offsetWidth / 2;
  const artW = Math.min(fig.offsetWidth, fig.offsetHeight * fig.naturalWidth / fig.naturalHeight);
  return fig.offsetLeft + (fig.offsetWidth - artW) / 2 + hx * artW;
}

function decorateBubbles(scope) {
  (scope || document).querySelectorAll('.speech-bubble').forEach(b => {
    const w = b.offsetWidth, h = b.offsetHeight;
    if (!w || !h) return;
    const fig = b.closest('.character-widget') && !b.dataset.tailAt
      ? b.closest('.character-widget').querySelector(':scope > img') : null;
    const tx = fig && fig.offsetWidth
      ? (cmHeadX(fig) - b.offsetLeft) / w
      : parseFloat(b.dataset.tailAt);
    const mouth = b.dataset.mouth && b.offsetParent ? b.dataset.mouth.split(',').map(parseFloat) : null;
    const P = mouth ? b.offsetParent : null;
    const key = w + 'x' + h + (fig ? 'f' + fig.offsetWidth + 'n' + fig.naturalWidth + 'h' + (fig.dataset.headX || '') : '') +
      (P ? 'm' + P.clientWidth + 'x' + P.clientHeight + '@' + b.offsetLeft + ',' + b.offsetTop : '');
    if (fig && !fig.complete && !fig.dataset.tailWait) {
      fig.dataset.tailWait = '1';
      fig.addEventListener('load', () => decorateBubbles(b.parentElement), { once: true });
    }
    if (b.dataset.bubbleSize === key) return;
    b.dataset.bubbleSize = key;
    const stale = b.querySelector('.bubble-shape');
    if (stale) stale.remove();
    if (!b.dataset.bubbleWatched) {
      b.dataset.bubbleWatched = '1';
      if (window.ResizeObserver) new ResizeObserver(() => decorateBubbles(b.parentElement || b)).observe(b);
    }
    let svg;
    if (mouth) {
      const mx = P.clientWidth * mouth[0] / 100 - b.offsetLeft, my = P.clientHeight * mouth[1] / 100 - b.offsetTop;
      svg = `<svg class="bubble-shape" style="left:0;top:0;width:${w}px;height:${h}px;overflow:visible" viewBox="0 0 ${w} ${h}" ` +
        `xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="${bubblePathMouth(w, h, tx, mx, my, parseFloat(b.dataset.beak))}" fill="white" stroke-width="3" stroke-linejoin="miter"/></svg>`;
    } else if (b.classList.contains('side-bubble--right')) {
      const td = BEAK_DEPTH + 4;
      svg = `<svg class="bubble-shape" style="left:0;top:0;width:${w + td}px;height:${h}px;overflow:visible" ` +
        `viewBox="0 0 ${w + td} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
        `<path d="${bubblePathSideRight(w, h)}" fill="white" stroke-width="3" stroke-linejoin="miter"/></svg>`;
    } else if (b.classList.contains('side-bubble')) {
      const td = BEAK_DEPTH + 4;
      svg = `<svg class="bubble-shape" style="left:${-td}px;top:0;width:${w + td}px;height:${h}px;overflow:visible" ` +
        `viewBox="${-td} 0 ${w + td} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
        `<path d="${bubblePathSideLeft(w, h)}" fill="white" stroke-width="3" stroke-linejoin="miter"/></svg>`;
    } else {
      const td = BEAK_DEPTH + 4;
      svg = `<svg class="bubble-shape" style="left:0;top:0;width:${w}px;height:${h + td}px;overflow:visible" ` +
        `viewBox="0 0 ${w} ${h + td}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
        `<path d="${bubblePathBottom(w, h, tx)}" fill="white" stroke-width="3" stroke-linejoin="miter"/></svg>`;
    }
    b.insertAdjacentHTML('afterbegin', svg);
  });
}
/* the photo box re-lays out with the window (the stage is fluid) - re-aim mouth beaks */
window.addEventListener('resize', () => requestAnimationFrame(() => {
  const sec = document.querySelector(`[data-screen="${typeof currentScreen !== 'undefined' ? currentScreen : -1}"]`);
  if (sec) decorateBubbles(sec);
}));

function advanceScreen() { goTo(currentScreen + 1); }

/* ── gestures: the GLOVE HAND (Elad 22.11.26, standing) on the approved ripple sprites ── */
function makeDragHint(id) {
  const el = document.createElement('div');
  el.className = 'drag-hint';
  el.id = id;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML =
    '<div class="drag-hint__travel">' +
      '<div class="drag-hint__ripple"><img src="../unit-assets/img/hint/ripple-ring-2.svg" alt=""></div>' +
      '<div class="drag-hint__cursor drag-hint__hand"><img src="../unit-assets/img/hint/hand.svg" alt=""></div>' +
    '</div>';
  return el;
}
function stageScale() {
  const app = document.getElementById('app');
  if (!app) return 1;
  const m = new DOMMatrixReadOnly(getComputedStyle(app).transform);
  return m.a || 1;
}
const SPARK_DIRS = [
  [0, -80], [56.57, -56.57], [80, 0], [56.57, 56.57],
  [0, 80], [-56.57, 56.57], [-80, 0], [-56.57, -56.57],
];
function makeClickHint(id) {
  const el = document.createElement('div');
  el.className = 'click-hint';
  el.id = id;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML =
    '<div class="click-hint__ripple1"><img src="../unit-assets/img/hint/ripple-ring-1.svg" alt=""></div>' +
    '<div class="click-hint__ripple2"><img src="../unit-assets/img/hint/ripple-ring-2.svg" alt=""></div>' +
    SPARK_DIRS.map(([dx, dy], i) =>
      `<div class="click-hint__spark" style="--dx:${dx}px; --dy:${dy}px; --d:${i * 3}ms"><img src="../unit-assets/img/hint/spark.svg" alt=""></div>`
    ).join('') +
    '<div class="click-hint__cursor click-hint__hand"><img src="../unit-assets/img/hint/hand.svg" alt=""></div>';
  /* a tap hint plays twice, then goes (scroll hints end on hintDrift) */
  el.addEventListener('animationend', e => {
    if (e.animationName === 'hintR1Op' && !el.id.endsWith('-hint-scroll')) el.remove();
    if (e.target === el && e.animationName === 'hintDrift') el.remove();
  });
  return el;
}
function muRectIn(sec, el) {
  const sc = stageScale(), sr = sec.getBoundingClientRect(), r = el.getBoundingClientRect();
  return { l: (r.left - sr.left) / sc, t: (r.top - sr.top) / sc, w: r.width / sc, h: r.height / sc };
}
function muTapHint(sec, el, id, dx, dy) {
  if (!sec || !el || document.getElementById(id)) return null;
  const r = muRectIn(sec, el), h = makeClickHint(id);
  h.style.left = (r.l + r.w / 2 + (dx || 0) - 150) + 'px';
  h.style.top = (r.t + r.h / 2 + (dy || 0) - 150) + 'px';
  sec.appendChild(h);
  return h;
}
const muDropHint = id => { const h = document.getElementById(id); if (h) h.remove(); };

/* ═══ THE video control (STANDING, Elad 19.11 + 23.11: "videos get controls like we did") - Figma Video Controls
   6640:37353: ONE 40px #303030 round button (white icon, hover #000) at the video's bottom-left; play <-> pause, at the
   END it becomes restart; a click anywhere on the video toggles too. It pulses until the first play (a deck "blinking
   play button"). Optional per screen: `data-gate` behaviour below = המשך + the end-bubble open when the video ends,
   and stay open on a revisit. Leaving the screen pauses it. ═══ */
const MU_VID = {};
function muVidEls(n) { return { v: document.getElementById(`s${n}-video`), b: document.getElementById(`s${n}-vc`), c: document.getElementById(`s${n}-continue`), box: document.querySelector(`#s${n} .mu-vid-box`) }; }
function muVidPaint(n) {
  const { v, b } = muVidEls(n);
  if (!v || !b) return;
  const ended = v.ended, playing = !v.paused && !ended;
  b.classList.toggle('is-playing', playing);
  b.classList.toggle('is-ended', ended);
  const box = b.closest('.mu-vid-box'); if (box) box.classList.toggle('is-playing', playing);
  b.setAttribute('aria-label', ended ? 'تشغيل الفيديو من البداية' : playing ? 'إيقاف الفيديو' : 'تشغيل الفيديو');
}
function muVidDone(n) {
  MU_VID[n] = true;
  const { c, box } = muVidEls(n);
  if (c) c.disabled = false;
  if (box) { box.classList.add('is-done'); requestAnimationFrame(() => decorateBubbles(box)); }
  if (typeof onUnitState === 'function') onUnitState(true);   /* platform: the watch gate is state, flushed when earned (guide §6.9.3) */
}
function muVidToggle(n) {
  const { v, b } = muVidEls(n);
  if (!v) return;
  if (b) b.classList.add('was-played');
  muDropHint(`s${n}-hint-play`);
  if (v.paused || v.ended) { muReadLeave(n); if (v.ended) v.currentTime = 0; const p = v.play(); if (p && p.catch) p.catch(() => {}); }
  else v.pause();
  muVidPaint(n);
}
function muVidEnter(n) {
  const { v, c, box } = muVidEls(n);
  if (!v) return;
  if (!v.dataset.wired) {
    v.dataset.wired = '1';
    ['play', 'pause', 'ended'].forEach(ev => v.addEventListener(ev, () => muVidPaint(n)));
    v.addEventListener('ended', () => muVidDone(n));
    /* Elad 23.11 (ds 0): a bubble with data-say-at="s" rises on the video clock, the moment she SAYS it (measured from
       the clip's audio), not at the end; once said it stays */
    v.addEventListener('timeupdate', () => muVidSay(n));
    v.addEventListener('error', () => muVidDone(n));   /* a missing file never locks the screen */
  }
  if (c) c.disabled = !MU_VID[n];   /* client QA 29.11 (ds 0, ds 9): המשך opens only once the video was watched to its end (stays open on a revisit) */
  if (box) box.classList.toggle('is-done', !!MU_VID[n]);
  /* Elad 24.11 (ds 0): no second (big) play button - the template control only, with the click hint on it until the first play */
  const vb = document.getElementById(`s${n}-vc`), sec = document.getElementById(`s${n}`);
  if (vb && sec && !vb.classList.contains('was-played') && v.paused) requestAnimationFrame(() => muTapHint(sec, vb, `s${n}-hint-play`));
  muVidPaint(n);
}
function muVidSay(n) {
  const { v, box } = muVidEls(n);
  if (!v || !box) return;
  box.querySelectorAll('.mu-vid-bubble[data-say-at]').forEach(bb => {
    if (!bb.classList.contains('is-said') && v.currentTime >= parseFloat(bb.dataset.sayAt)) {
      bb.classList.add('is-said'); requestAnimationFrame(() => decorateBubbles(box));
    }
  });
}
function muVidLeave(n) { const { v } = muVidEls(n); if (v && !v.paused) { v.pause(); muVidPaint(n); } }

/* ═══ Text Reading with Audio – With Image (Figma 6737:29097 / 29191 / 6743:29255 / 29307, Elad 23.11): the mode
   button plays the screen's narration (label האזנה + play icon) and turns into עצירה + pause while it plays; a second
   click pauses. המשך opens once the narration has played to its end (grey in every template state) - or at once when
   the file is missing, so the screen never locks. Leaving the screen stops the audio. ═══ */
const MU_READ = {};
function muReadEls(n) { return { a: document.getElementById(`s${n}-narration`), b: document.getElementById(`s${n}-audio`), c: document.getElementById(`s${n}-continue`) }; }
function muReadPaint(n) {
  const { a, b } = muReadEls(n);
  if (!a || !b) return;
  const on = !a.paused && !a.ended;
  b.classList.toggle('is-playing', on);
  b.setAttribute('aria-pressed', String(on));
  b.setAttribute('aria-label', on ? 'إيقاف القراءة الصوتية' : 'الاستماع إلى النص');
  const l = b.querySelector('.tra-label');
  if (l) l.textContent = on ? l.dataset.pause : l.dataset.play;
}
/* Elad 23.11: every screen with a producer voice-over gets the template's האזנה button (built here when the screen's
   markup lacks it - engine question screens, popups); the file per screen: */
const MU_NARR = { 0: 'narration-s0.mp3', 1: 'narration-s1.mp3', 2: 'narration-s2.mp3', 6: 'narration-s6.mp3', 7: 'narration-s7.mp3', 8: 'narration-s8.mp3', 9: 'narration-s9.mp3', 22: 'narration-s22.mp3', 27: 'narration-s27.mp3' };
const MU_READ_ICON = `<span class="tra-icon" aria-hidden="true">
  <img class="tra-ico-bg" src="../unit-assets/img/audio/circle.svg" alt="">
  <img class="tra-ico tra-ico-play" src="../unit-assets/img/audio/play.svg" alt="">
  <img class="tra-ico tra-ico-play-h" src="../unit-assets/img/audio/play-hover.svg" alt="">
  <img class="tra-ico tra-ico-bar1" src="../unit-assets/img/audio/pause-bar-1.svg" alt="">
  <img class="tra-ico tra-ico-bar2" src="../unit-assets/img/audio/pause-bar-1.svg" alt="">
  <img class="tra-ico tra-ico-pause-h" src="../unit-assets/img/audio/pause-hover.svg" alt=""></span>`;
function muReadEnsure(n) {
  if (!MU_NARR[n] || document.getElementById(`s${n}-audio`)) return;
  const sec = document.querySelector(`[data-screen="${n}"]`);
  if (!sec) return;
  sec.insertAdjacentHTML('afterbegin', `<audio id="s${n}-narration" src="assets/audio/${MU_NARR[n]}?v=2026122001ar" preload="${n === (window.PART_CONFIG || {}).start ? 'auto' : 'none'}"></audio>`);
  const btn = `<button type="button" class="tra-btn" id="s${n}-audio" aria-label="الاستماع إلى النص" aria-pressed="false" onclick="muReadToggle(${n})">` +
    `<span class="tra-label" data-play="استماع" data-pause="إيقاف">استماع</span>${MU_READ_ICON}</button>`;
  const title = sec.querySelector('.mu-pop-title');
  if (title) { title.classList.add('has-tra'); title.insertAdjacentHTML('beforeend', btn.replace('class="tra-btn"', 'class="tra-btn tra-btn--inline"')); }
  else { sec.classList.add('has-tra'); sec.insertAdjacentHTML('beforeend', btn); }
}
/* the 16.11 standing rule (materials-climate-02 m2Narr*): on a narrated screen whose copy is wrapped in .tra-nl[data-t],
   each sentence shows once the AUDIO CLOCK passes its data-t (pause / replay never drift); heard once = the whole text,
   also on a revisit. No "הצגת הטקסט" button (Elad 23.11: never - the template decides) */
let muReadRaf = 0;
/* Elad 24.11 (ds 0, תיקון גורף): the unit has a lot of narration - listening is NOT required. The text is on screen from
   the start, המשך is open, and the האזנה button simply plays the voice-over when the learner wants it. */
function muReadText(n) {
  document.querySelectorAll(`[data-screen="${n}"] .tra-nl`).forEach(l => l.classList.add('is-shown'));
}
function muReadTick(n) {
  cancelAnimationFrame(muReadRaf);
  const { a } = muReadEls(n);
  const step = () => { if (!a || a.paused) return; muReadText(n); muReadRaf = requestAnimationFrame(step); };
  step();
}
function muReadGated() { return false; }   /* Elad 24.11: narration never gates המשך */
function muReadOpen(n) { MU_READ[n] = true; if (!muReadGated(n)) return; const { c } = muReadEls(n); if (c) c.disabled = false; }
function muReadToggle(n) {
  const { a } = muReadEls(n);
  if (!a) return;
  if (a.paused || a.ended) {
    muVidLeave(n);   /* one medium at a time: the narration pauses the screen's video */
    if (a.ended) a.currentTime = 0; const p = a.play(); if (p && p.catch) p.catch(() => muReadOpen(n));
  } else a.pause();
  muReadPaint(n);
}
function muReadEnter(n) {
  const { a, c } = muReadEls(n);
  if (!a) return;
  if (!a.dataset.wired) {
    a.dataset.wired = '1';
    ['play', 'pause', 'ended'].forEach(ev => a.addEventListener(ev, () => muReadPaint(n)));
    a.addEventListener('play', () => muReadTick(n));
    a.addEventListener('ended', () => { muReadOpen(n); muReadText(n, true); });
    a.addEventListener('error', () => muReadOpen(n));
    if (a.error) muReadOpen(n);   /* (networkState 3 is also the state of a just-inserted <audio> - it marked fresh screens as heard) */
  }
  if (c && muReadGated(n)) c.disabled = !MU_READ[n];
  muReadPaint(n); muReadText(n);
}
function muReadLeave(n) {
  const { a } = muReadEls(n);
  if (a && !a.paused) { a.pause(); muReadPaint(n); }
}

/* ═══ S4 · deck 7-8 · ScratchCardsReveal - air-uses-01 S13 (QA 03.11 + 10.11) as is: the cover is a
   brushed-silver foil with the card's picture on a white disc and a "גרדו כאן" tag; scratching erases it
   (destination-out), 75% cleans the whole card; Enter / Space reveals; the revealed card keeps its picture as the
   icon (top-left). Identical to air-uses-01 (Elad 23.11: "the logic for the scratch cards we already have"). המשך after
   all three. ═══ */
const MU_SC = { brush: 46, threshold: 0.75, revealed: [false, false, false], inited: false };
function muScratchPaint(card) {
  const cv = card.querySelector('.au-scratch-cover');
  const w = card.clientWidth, h = card.clientHeight;
  const ratio = stageScale() * (window.devicePixelRatio || 1);
  cv.width = Math.round(w * ratio); cv.height = Math.round(h * ratio);
  cv.style.width = w + 'px'; cv.style.height = h + 'px';
  const ctx = cv.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#C9D1DC'); g.addColorStop(.35, '#EEF2F7'); g.addColorStop(.5, '#D5DCE6');
  g.addColorStop(.7, '#F4F6FA'); g.addColorStop(1, '#BCC5D2');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2;
  for (let x = -h; x < w; x += 9) { ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x + h, 0); ctx.stroke(); }
  ctx.restore();
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = Math.random() < .5 ? 'rgba(255,255,255,.5)' : 'rgba(120,132,150,.18)';
    ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1);
  }
  const R = Math.min(w, h) / 2 - 58, cx = w / 2, cy = h / 2 - 14;
  ctx.save(); ctx.shadowColor = 'rgba(40,60,90,.22)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  const img = new Image();
  /* Elad 24.11 (ds 4): the picture COVERS the whole inner circle (cover-fit to its diameter, aspect kept - it was a
     1.5R square with a white rim inside the disc) */
  img.onload = () => { const d = 2 * R, k = Math.max(d / img.naturalWidth, d / img.naturalHeight), iw = img.naturalWidth * k, ih = img.naturalHeight * k;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R - 1, 0, Math.PI * 2); ctx.clip(); ctx.drawImage(img, cx - iw / 2, cy - ih / 2, iw, ih); ctx.restore();
    /* Elad 24.11 (ds 4): the card's title on its front, as the deck draws it - a white label over the bottom of the picture
       (taken from the back's own title; part of the cover, so scratching takes it away too) */
    const t = card.querySelector('.au-scratch-body strong'), title = t ? t.textContent.replace(/[:\s]+$/, '') : '';
    const label = () => { if (!title) return;
      ctx.save(); ctx.font = '700 22px Calibri, Carlito, Arial, sans-serif'; ctx.direction = 'rtl'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const lw = ctx.measureText(title).width + 36, lh = 40, ly = cy + R * 0.62;
      ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.beginPath(); ctx.roundRect(cx - lw / 2, ly - lh / 2, lw, lh, 10); ctx.fill();
      ctx.fillStyle = '#303030'; ctx.fillText(title, cx, ly + 1); ctx.restore(); };
    (document.fonts && document.fonts.load) ? document.fonts.load('700 22px Calibri').then(label, label) : label(); };
  img.src = card.dataset.cover;
  muScratchMask(card);
}
/* the cover carries a PHOTO, which taints the canvas whenever the page is not same-origin (file://, some LMS
   hosts) - getImageData then throws and no card ever opened. The share scratched is read from a twin MASK canvas
   that only ever receives the erase strokes (never a picture), so it can always be read. */
function muScratchMask(card) {
  const cv = card.querySelector('.au-scratch-cover');
  if (!card._mask) card._mask = document.createElement('canvas');
  const m = card._mask;
  m.width = cv.width; m.height = cv.height;
  const x = m.getContext('2d', { willReadFrequently: true });
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.fillStyle = '#000'; x.fillRect(0, 0, m.width, m.height);
  return m;
}
function muScratchErased(cv) {
  const m = cv.parentElement._mask || cv;
  let d;
  try { d = m.getContext('2d').getImageData(0, 0, m.width, m.height).data; } catch (e) { return 0; }
  let clear = 0, total = 0;
  for (let i = 3; i < d.length; i += 64) { total++; if (d[i] <= 10) clear++; }
  return total ? clear / total : 0;
}
function muScratchReveal(card) {
  const i = Number(card.dataset.index);
  if (MU_SC.revealed[i]) return;
  MU_SC.revealed[i] = true;
  muDropHint('s4-hint-scratch');
  const cv = card.querySelector('.au-scratch-cover');
  if (cv) { const x = cv.getContext('2d'); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.restore(); }
  card.classList.add('is-revealed');
  card.setAttribute('aria-expanded', 'true');
  const c = document.getElementById('s4-continue');
  if (c) c.disabled = !MU_SC.revealed.every(Boolean);
  if (typeof onUnitState === 'function') onUnitState(true);   /* platform: a revealed card is state */
}
function muScratchInit() {
  if (MU_SC.inited) return;
  MU_SC.inited = true;
  document.querySelectorAll('#s4 .au-scratch').forEach(card => {
    const cv = card.querySelector('.au-scratch-cover');
    let on = false, lx = 0, ly = 0;
    const pt = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * card.clientWidth, y: (e.clientY - r.top) / r.height * card.clientHeight }; };
    const erase = (x0, y0, x1, y1) => {
      muDropHint('s4-hint-scratch');
      card.classList.add('is-scratching');
      const ctx = cv.getContext('2d');
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = '#000';
      const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / (MU_SC.brush / 2)));
      const ratio = cv.width / card.clientWidth;
      const mx = card._mask ? card._mask.getContext('2d') : null;
      if (mx) { mx.setTransform(ratio, 0, 0, ratio, 0, 0); mx.globalCompositeOperation = 'destination-out'; mx.fillStyle = '#000'; }
      for (let s = 0; s <= steps; s++) {
        const px = x0 + (x1 - x0) * s / steps, py = y0 + (y1 - y0) * s / steps;
        ctx.beginPath(); ctx.arc(px, py, MU_SC.brush, 0, Math.PI * 2); ctx.fill();
        if (mx) { mx.beginPath(); mx.arc(px, py, MU_SC.brush, 0, Math.PI * 2); mx.fill(); }
      }
    };
    cv.addEventListener('pointerdown', e => {
      if (MU_SC.revealed[card.dataset.index]) return;
      on = true; cv.setPointerCapture(e.pointerId);
      const p = pt(e); lx = p.x; ly = p.y; erase(lx, ly, lx, ly);
    });
    let lastCheck = 0;
    cv.addEventListener('pointermove', e => {
      if (!on) return; const p = pt(e); erase(lx, ly, p.x, p.y); lx = p.x; ly = p.y;
      const t = performance.now();
      if (t - lastCheck > 120) { lastCheck = t; if (muScratchErased(cv) >= MU_SC.threshold) { on = false; muScratchReveal(card); } }
    });
    const end = () => { if (!on) return; on = false; if (muScratchErased(cv) >= MU_SC.threshold) muScratchReveal(card); };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); muScratchReveal(card); } });
  });
}
function muScratchEnter() {
  muScratchInit();
  const paint = () => document.querySelectorAll('#s4 .au-scratch').forEach(card => {
    if (!MU_SC.revealed[card.dataset.index]) { card.classList.remove('is-scratching'); muScratchPaint(card); }
  });
  paint();
  const c = document.getElementById('s4-continue');
  if (c) c.disabled = !MU_SC.revealed.every(Boolean);
  if (!MU_SC.revealed.some(Boolean)) requestAnimationFrame(() => {
    const h = muTapHint(document.getElementById('s4'), document.querySelector('#s4 .au-scratch[data-index="0"]'), 's4-hint-scratch');
    if (h) h.classList.add('au-scrub');
  });
}

/* ═══ S5 · deck 9 · the tests hub (TextWithCallout media=image): each photo opens its PopupPage (deck 10-12 =
   screens 6-8, each a one-attempt hotspot question). Any order; a visited test gets the ✓ chip; המשך after
   all three (notes). A popup's forward / back both return to the hub (nextScreen / backScreen = 5). ═══ */
const MU_HUB = { visited: {} };
function muHubOpen(n) { goTo(n); }
/* STANDING (Elad 23.11, ds 8): every hotspot question opens with the glove tap hint on its first hotspot - the S5 hint
   (makeClickHint: ripples + sparks + hand), plays twice and goes; gone at the first touch; not once answered */
function muHotspotHint(sec, n) {
  const id = sec.id + '-hint-hs';
  const st = typeof quizState !== 'undefined' && quizState[n];
  if (st && (st.done || st.selected)) { muDropHint(id); return; }
  requestAnimationFrame(() => {
    const h = muTapHint(sec, sec.querySelector('.mu-hs'), id);
    /* Elad 23.11 (ds 6): NO hand on a hotspot - the ripples + sparks alone mark it */
    if (h) { const hand = h.querySelector('.click-hint__hand'); if (hand) hand.remove(); }
    if (h) sec.addEventListener('pointerdown', () => muDropHint(id), { once: true });
  });
}
function muHubVisit(n) { MU_HUB.visited[n] = true; }
/* client QA 29.11 (ds 5): the ✓ and המשך follow the ANSWERED tests - opening a popup and pressing חזרה marks nothing */
function muHubDone(k) { const st = typeof quizState !== 'undefined' && quizState[k]; return !!(st && st.done); }
function muHubEnter() {
  const sec = document.getElementById('s5');
  if (!sec) return;
  sec.querySelectorAll('.mu-test').forEach(t => {
    const seen = muHubDone(t.dataset.target);
    t.classList.toggle('is-visited', seen);
    t.setAttribute('aria-label', t.dataset.name + (seen ? ' - اكتملت' : ''));
  });
  const all = [6, 7, 8].every(muHubDone);
  const c = document.getElementById('s5-continue');
  if (c) c.disabled = !all;
  if (!Object.keys(MU_HUB.visited).length) requestAnimationFrame(() => {
    muTapHint(sec, sec.querySelector('.mu-test[data-target="6"] .mu-test-img'), 's5-hint-test');
  });
  else muDropHint('s5-hint-test');
}

/* HookOpenQuestion (deck 33): המשך opens once ANY text is in the box (notes) */
function muOpenGate(n) { const ta = document.getElementById(`s${n}-answer`), c = document.getElementById(`s${n}-continue`); if (ta && c) c.disabled = !ta.value.trim(); }

function muSSBubbles(n) { const host = document.getElementById(`s${n}`); if (host) requestAnimationFrame(() => decorateBubbles(host)); }

/* a companion clip restarts on every entry */
function muClipPlay(n) { const v = document.querySelector(`[data-screen="${n}"] video.mu-monster`); if (v) { try { v.currentTime = 0; } catch (e) {} const p = v.play(); if (p && p.catch) p.catch(() => {}); } }

/* ═══ S10 · deck 14-15 · FlipCards (template-library, Elad 22.11.26) - the template's JS as is ═══ */
const FLIP_SCREEN_ID = 's10', FLIP_CARDS = [0, 1, 2, 3];
const mcFlipState = { flipped: {} };
function mcFlip(cardEl) {
  const i = Number(cardEl.dataset.index);
  const inner = cardEl.querySelector('.frc-card-inner');
  cardEl.classList.add('is-turning');
  if (inner) inner.addEventListener('transitionend', () => cardEl.classList.remove('is-turning'), { once: true });
  const open = cardEl.classList.toggle('is-flipped');
  cardEl.setAttribute('aria-expanded', String(open));
  const front = cardEl.querySelector('.frc-card-front'), back = cardEl.querySelector('.frc-card-back');
  if (front) front.toggleAttribute('aria-hidden', open);
  if (back) back.toggleAttribute('aria-hidden', !open);
  mcFlipState.flipped[i] = true;
  const h = document.getElementById(FLIP_SCREEN_ID + '-hint-cards');
  if (h) h.remove();
  mcFlipGate();
  if (typeof onUnitState === 'function') onUnitState(true);   /* platform: a turned card is state (the gate) */
}
function mcFlipGate() {
  const c = document.getElementById(FLIP_SCREEN_ID + '-continue');
  if (c) c.disabled = FLIP_CARDS.some(i => !mcFlipState.flipped[i]);
}
function mcFlipEnter() {
  mcFlipGate();
  if (document.getElementById(FLIP_SCREEN_ID + '-hint-cards')) return;
  if (!FLIP_CARDS.some(k => mcFlipState.flipped[k])) mcFlipHint(0);
}
function mcFlipHint(k) {
  const sec = document.getElementById(FLIP_SCREEN_ID);
  const card = sec && sec.querySelector(`.frc-card[data-index="${k}"]`);
  if (!card) return;
  const old = document.getElementById(FLIP_SCREEN_ID + '-hint-cards');
  if (old) old.remove();
  const hint = makeClickHint(FLIP_SCREEN_ID + '-hint-cards');
  sec.appendChild(hint);
  requestAnimationFrame(() => {
    const sc = stageScale(), sr = sec.getBoundingClientRect(), r = card.getBoundingClientRect();
    hint.style.left = ((r.right - sr.left) / sc - 150 - 18) + 'px';
    hint.style.top = ((r.top - sr.top) / sc - 150 + 18) + 'px';
  });
}

/* ═══ S11 · deck 16 · the three boxes "float up like magic bubbles" (notes) - one after the other on a
   FRESH entry (the 09.11 rule: deck staged reveals are back); המשך stays open. ═══ */
const muRiseTimers = [];
function muBubblesRise(n) {
  if (!muFresh) return;
  const items = [...document.querySelectorAll(`#s${n} .mu-rise`)];
  muRiseTimers.splice(0).forEach(clearTimeout);
  items.forEach(it => it.classList.remove('is-in'));
  void document.body.offsetWidth;
  items.forEach((it, i) => muRiseTimers.push(setTimeout(() => it.classList.add('is-in'), 400 + i * 700)));
}

/* ═══════════════════════════════════════════════════════════════════
   Scroll screens with questions inside (deck 19+20 = S13), LIFTED WHOLESALE from character-materials-02 (26.10,
   approved; ScrollSetScreen policy, maven-skills §8l): one .cm-ss-sec per deck slide, the questions are ENGINE
   questions embedded in place (QUESTIONS `embedIn` + a pseudo screen outside every part range), each with its
   own צדקתי? and inline feedback; the screen's המשך opens once every question is answered AND the learner
   reached the end. A section after an unanswered question stays closed (cmSSReveal). Unchanged except: no inline
   (non-engine) questions in this unit - CM_SCROLL_QS is empty.
   ═══════════════════════════════════════════════════════════════════ */
const CM_SCROLL_QS = [];
const cmSS = { scr: {} };
const cmSSq = id => CM_SCROLL_QS.find(q => q.id === id);
const cmSSBox = id => document.querySelector(`[data-ss-q="${id}"]`);
const cmSSScr = n => (cmSS.scr[n] = cmSS.scr[n] || { end: false, devOpen: 0, hintTop: 0 });
const cmSSQs = n => CM_SCROLL_QS.filter(q => q.screen === n);
const CM_BULB = `<svg class="quiz-hint-icon" viewBox="0 0 25.9999 22.2883" fill="none" aria-hidden="true"><path d="M17.7925 2.76345C16.3676 1.37911 14.5057 0.68776 12.5488 0.815545C9.07995 1.04163 6.27286 3.9168 6.01796 7.50134C5.85646 9.77363 6.7035 11.9443 8.34374 13.4548C9.23036 14.2723 9.74016 15.465 9.74016 16.7265H11.2284H14.7733H16.2615C16.2615 15.4847 16.7919 14.2707 17.7181 13.3959C19.17 12.0263 20.0012 10.0751 20.0012 8.04361C20.0012 6.01215 19.1953 4.12486 17.7909 2.76018L17.7925 2.76345ZM13.0001 5.54524C11.6701 5.54524 10.5856 6.66582 10.5856 8.04525C10.5856 8.46956 10.2515 8.81524 9.84149 8.81524C9.43143 8.81524 9.09736 8.46956 9.09736 8.04525C9.09736 5.8172 10.8484 4.00527 13.0001 4.00527C13.4133 4.00527 13.7473 4.35094 13.7473 4.77525C13.7473 5.19957 13.4133 5.54524 13.0001 5.54524Z" fill="currentColor"/><path d="M9.73858 19.6245C9.73858 20.3289 9.99823 20.9908 10.478 21.4904L10.4938 21.5068C10.9783 22.0098 11.6242 22.2883 12.3114 22.2883H13.6888C14.3775 22.2883 15.025 22.0114 15.5111 21.5052C15.9956 21.0039 16.2631 20.3355 16.2631 19.6277V17.9895H9.73858V19.6245ZM11.2268 19.5294H14.7717V19.6277C14.7717 19.9243 14.6609 20.2077 14.4566 20.419C14.254 20.6254 13.9753 20.7483 13.6888 20.7483H12.3114C12.028 20.7483 11.7588 20.6336 11.5561 20.4305L11.5451 20.4174C11.3424 20.211 11.2268 19.9226 11.2268 19.6261V19.5311V19.5294Z" fill="currentColor"/><path d="M25.2558 7.27531H22.607C22.1954 7.27531 21.8629 7.62099 21.8629 8.0453C21.8629 8.46961 22.197 8.81529 22.607 8.81529H25.2558C25.6674 8.81529 25.9999 8.46961 25.9999 8.0453C25.9999 7.62099 25.6658 7.27531 25.2558 7.27531Z" fill="currentColor"/><path d="M4.1386 8.0453C4.1386 7.61935 3.80453 7.27531 3.39447 7.27531H0.744124C0.332481 7.27531 0 7.62099 0 8.0453C0 8.46961 0.334064 8.81529 0.744124 8.81529H3.39289C3.80453 8.81529 4.13701 8.46961 4.13701 8.0453H4.1386Z" fill="currentColor"/><path d="M20.8702 3.11398C21.0175 3.11398 21.1663 3.06811 21.2961 2.97472L23.4667 1.40198C23.804 1.15788 23.8847 0.677863 23.6488 0.328911C23.4129 -0.0200418 22.949 -0.105232 22.6118 0.140509L20.4412 1.71325C20.1039 1.95736 20.0232 2.43737 20.2591 2.78632C20.4032 3.00094 20.6343 3.11562 20.8702 3.11562V3.11398Z" fill="currentColor"/><path d="M4.70372 13.1172L2.53309 14.69C2.19586 14.9341 2.11512 15.4141 2.35102 15.763C2.49509 15.9777 2.72625 16.0923 2.96215 16.0923C3.10939 16.0923 3.25822 16.0465 3.38804 15.9531L5.55867 14.3803C5.8959 14.1362 5.97665 13.6562 5.74074 13.3073C5.50484 12.9583 5.04095 12.8731 4.70372 13.1189V13.1172Z" fill="currentColor"/><path d="M23.4668 14.6884L21.2961 13.1157C20.9589 12.8716 20.495 12.9567 20.2591 13.3041C20.0232 13.653 20.1055 14.133 20.4412 14.3771L22.6118 15.9499C22.7416 16.0449 22.8904 16.0891 23.0377 16.0891C23.272 16.0891 23.5032 15.9744 23.6488 15.7598C23.8847 15.4109 23.8024 14.9309 23.4668 14.6868V14.6884Z" fill="currentColor"/><path d="M5.55869 1.71322L3.38806 0.140478C3.05083 -0.103625 2.58694 -0.0184349 2.35104 0.328879C2.11513 0.677832 2.19746 1.15785 2.53311 1.40195L4.70374 2.97469C4.83356 3.06971 4.98239 3.11395 5.12963 3.11395C5.36395 3.11395 5.5951 2.99927 5.74076 2.78465C5.97666 2.4357 5.89434 1.95569 5.55869 1.71158V1.71322Z" fill="currentColor"/></svg>`;
function cmScrollBuild() {
  if (typeof CM_SCROLL_QS === 'undefined') return;
  CM_SCROLL_QS.forEach(q => {
    const scroll = document.getElementById(`s${q.screen}-scroll`);
    if (!scroll) return;   /* another component's screen */
    cmSS[q.id] = { attempts: 0, done: false, sel: [] };
    const stem = scroll.querySelector(`[data-ss-stem="${q.id}"]`);
    if (stem && q.stem) stem.innerHTML = q.stem;
    const tbl = scroll.querySelector(`[data-ss-table="${q.id}"]`);
    if (tbl && q.content) tbl.innerHTML = q.content;
    const box = cmSSBox(q.id);
    if (!box) return;
    const multi = q.type === 'multi';
    /* 26.10: a dropdown question (deck 57's key tree) - selects in the layout */
    const ddSel = i => `<select class="dd-select" data-slot="${i}" onchange="cmSSDropChange('${q.id}')">
      <option value="" disabled hidden selected>${q.blanks[i].placeholder || 'اختاروا'}</option>${q.blanks[i].pool.map(v => `<option value="${v}">${v}</option>`).join('')}</select>`;
    const answers = q.type === 'dropdown'
      ? q.layout.replace(/\{\{(\d+)\}\}/g, (_, i) => ddSel(Number(i)))
      : null;
    box.innerHTML = answers !== null ? `${answers}
      <div class="cm-ss-actions">
        <button type="button" class="quiz-check cm-ss-check" disabled onclick="cmSSCheck('${q.id}')"><span class="nav-label" data-label="هل إجابتي صحيحة؟">هل إجابتي صحيحة؟</span></button>
        ${q.hint && q.hintPolicy !== 'none' ? `<button type="button" class="quiz-hint cm-ss-hintbtn"${q.hintPolicy === 'after-wrong' ? ' hidden' : ''} aria-expanded="false" onclick="cmSSHintToggle('${q.id}')">${CM_BULB}<span class="nav-label" data-label="هل يمكنني الحصول على تلميح؟">هل يمكنني الحصول على تلميح؟</span></button>` : ''}
      </div>
      <div class="cm-ss-fb" aria-live="polite"></div>` : `
      <div class="scq-answers" role="${multi ? 'group' : 'radiogroup'}" aria-label="خيارات الإجابة">
        ${q.options.map(o => `
        <div class="scq-opt ${multi ? 'is-multi' : ''}" role="${multi ? 'checkbox' : 'radio'}" aria-checked="false" tabindex="0"
             data-id="${o.id}" onclick="cmSSSelect('${q.id}', this)"
             onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();cmSSSelect('${q.id}', this);}">
          <span class="scq-radio ${multi ? 'is-box' : ''}"></span>
          <span class="scq-opt-text">${o.html}</span>
        </div>`).join('')}
      </div>
      <div class="cm-ss-actions">
        <button type="button" class="quiz-check cm-ss-check" disabled onclick="cmSSCheck('${q.id}')"><span class="nav-label" data-label="هل إجابتي صحيحة؟">هل إجابتي صحيحة؟</span></button>
        ${q.hint && q.hintPolicy !== 'none' ? `<button type="button" class="quiz-hint cm-ss-hintbtn"${q.hintPolicy === 'after-wrong' ? ' hidden' : ''} aria-expanded="false" onclick="cmSSHintToggle('${q.id}')">${CM_BULB}<span class="nav-label" data-label="هل يمكنني الحصول على تلميح؟">هل يمكنني الحصول على تلميح؟</span></button>` : ''}
      </div>
      <div class="cm-ss-fb" aria-live="polite"></div>`;
  });
  document.querySelectorAll('.cm-ss-screen').forEach(sec => {
    const n = Number(sec.dataset.screen), scroll = document.getElementById(`s${n}-scroll`);
    if (!scroll) return;
    /* the gesture goes on the learner's own scroll - not on the smooth
       scrollIntoView that brings a feedback panel into view (a move of 40px+
       away from where the hint was shown) */
    scroll.addEventListener('scroll', () => {
      const h = document.getElementById(`s${n}-hint-scroll`);
      if (h && Math.abs(scroll.scrollTop - cmSSScr(n).hintTop) > 40) h.remove();
      cmSSLatchEnd(n);
    }, { passive: true });
    cmSSReveal(n);
  });
}
/* Elad 26.10: the scroll opens step by step - a section AFTER an unanswered
   question stays closed until that question is answered (S5: deck 8 + 9 show on
   entry; 9 opens 10 + 11, 11 opens 12 + 13, 13 opens 14, 14 opens 15).
   `devOpen` lets the DEV bar's n.k reach a section without answering. */
function cmSSReveal(n) {
  const secs = [...document.querySelectorAll(`#s${n} .cm-ss-sec`)];
  let open = true;
  secs.forEach((sec, i) => {
    sec.classList.toggle('is-locked', !open && i >= cmSSScr(n).devOpen);
    const qb = sec.querySelector('[data-ss-q]');
    if (qb && !(cmSS[qb.dataset.ssQ] && cmSS[qb.dataset.ssQ].done)) open = false;
    const eb = sec.querySelector('[data-embed-q]');
    if (eb && !(typeof quizState !== 'undefined' && quizState[eb.dataset.embedQ] && quizState[eb.dataset.embedQ].done)) open = false;
  });
}
/* the scroll gesture beside the bar whenever there is more below the view -
   on entry and again each time an answer opens the next section (Elad 26.10) */
function cmSSHint(n, delay) {
  const sec = document.getElementById(`s${n}`), sc = document.getElementById(`s${n}-scroll`);
  if (!sec || !sc || typeof makeClickHint !== 'function') return;
  setTimeout(() => {
    if (!sec.classList.contains('active')) return;
    const id = `s${n}-hint-scroll`, old = document.getElementById(id);
    if (old) old.remove();
    if (sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 8) return;   /* nothing more below */
    cmSSScr(n).hintTop = sc.scrollTop;
    const hint = makeClickHint(id);
    hint.addEventListener('animationend', e => {
      if (e.target === hint && e.animationName === 'hintDrift') hint.remove();
    });
    sec.appendChild(hint);
  }, delay);
}
function cmSSLatchEnd(n) {
  const sc = document.getElementById(`s${n}-scroll`);
  /* "the end" is the end of the WHOLE scroll: only once the last section is open */
  const last = document.querySelector(`#s${n} .cm-ss-sec:last-child`);
  if (sc && sc.clientHeight && last && !last.classList.contains('is-locked') &&
      sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 8) cmSSScr(n).end = true;
  cmSSGate(n);
}
function cmSSGate(n) {
  const btn = document.getElementById(`s${n}-continue`);
  if (!btn || typeof CM_SCROLL_QS === 'undefined') return;
  const embedsDone = (typeof QUESTIONS === 'undefined') || QUESTIONS.filter(q => q.embedIn === n)
    .every(q => quizState[q.screen] && quizState[q.screen].done);
  /* Elad 24.11 (ds 15): המשך opens once every question is answered (its feedback seen) - no need to scroll to the end */
  btn.disabled = !(embedsDone && cmSSQs(n).every(q => cmSS[q.id] && cmSS[q.id].done));
  /* platform layer: on the component's last screen (and 03's stop screen) a finished component keeps its button
     disabled - a scroll event after the end click must not re-open it (D-8; live round 29.11, as cm-02 8ac6b25) */
  if (typeof restoreEndedButton === 'function' && currentScreen === n) { try { restoreEndedButton(); } catch (e) {} }
}
/* on entry: re-check the gate, and show the scroll gesture when there is more
   below (measured on entry - a display:none scroller measures 0) */
function cmScrollEnter(n) {
  if (!document.getElementById(`s${n}-scroll`)) return;
  cmSSReveal(n);
  cmSSLatchEnd(n);
  /* Elad 24.11 (ds 13, גורף): on a scroll with question SECTIONS the gesture waits for the first section's צדקתי? -
     never on entry (cmEmbedCheck / the resolved handler show it); a plain reading scroll keeps it on entry */
  if (!document.querySelector(`#s${n} [data-embed-q], #s${n} [data-ss-q]`)) cmSSHint(n, 320);
}
/* DEV bar: "n.k" lands on the k-th deck slide inside a scroll screen and
   reports the step back, so the arrows walk n.1 … n.last (engine.js hook) */
function devGoToStep(n, k) {
  const sc = document.getElementById(`s${n}-scroll`);
  if (!sc) return;
  cmSSScr(n).devOpen = Math.max(cmSSScr(n).devOpen, k);   /* review only: open up to slide k */
  cmSSReveal(n);
  muSSBubbles(n);
  const sec = sc.querySelectorAll('.cm-ss-sec')[k - 1];
  if (!sec) return;
  sc.scrollTop = sec.offsetTop;
  if (window.parent !== window) window.parent.postMessage({ type: 'DEV_SCREEN', screen: n, step: k }, '*');
}
/* ── an ENGINE question embedded in a scroll section (26.10, deck 69: a drag in a
   scroll). Its QUESTIONS entry carries `embedIn: <host screen>` and a pseudo screen
   number outside every part range, so quizBuildScreens skips it; here it is built
   into [data-embed-q] as a .quiz-screen wrapper, so the engine's own drag, marks,
   retry, partly-right wording, answer toggle and hint card all work unchanged. The
   scroll-set rules hold: its צדקתי? sits under the question and never becomes המשך,
   the feedback is inline, the screen's המשך is the only way on. ── */
function cmEmbedBuild() {
  if (typeof QUESTIONS === 'undefined') return;
  QUESTIONS.filter(q => q.embedIn !== undefined).forEach(q => {
    const host = document.querySelector(`[data-embed-q="${q.screen}"]`);
    if (!host) return;
    quizState[q.screen] = { attempts: 0, done: false, hintUsed: false, selected: null, selectedSet: [], drops: {} };
    host.innerHTML = `<div class="quiz-screen cm-embed" id="q${q.screen}" data-screen="${q.screen}">
      ${q.stem ? `<div class="quiz-stem">${q.stem}</div>` : ''}
      ${quizInteractionHTML(q)}
      <div class="cm-ss-actions">
        <button type="button" class="quiz-check cm-ss-check" id="q${q.screen}-check" disabled onclick="cmEmbedCheck(${q.screen})"><span class="nav-label" data-label="هل إجابتي صحيحة؟">هل إجابتي صحيحة؟</span></button>
        ${q.hintPolicy === 'none' ? '' : `<button type="button" class="quiz-hint cm-ss-hintbtn" id="q${q.screen}-hint" onclick="quizOpenHint(${q.screen})"${q.hintPolicy === 'after-wrong' ? ' style="visibility:hidden"' : ''}>${CM_BULB}<span class="nav-label" data-label="هل يمكنني الحصول على تلميح؟">هل يمكنني الحصول على تلميح؟</span></button>`}
      </div>
      <div class="quiz-feedbox" id="q${q.screen}-feedbox"></div>
    </div>`;
    if (q.type === 'dnd') quizDndRender(q.screen, q);
    /* resolved: the bar label stays צדקתי? (disabled), the host scroll opens on */
    window[`s${q.screen}Resolved`] = () => {
      const c = document.getElementById(`q${q.screen}-check`);
      if (c) { navLabel(c, 'هل إجابتي صحيحة؟'); c.disabled = true; }
      cmSSReveal(q.embedIn); cmSSGate(q.embedIn);
      /* Elad 23.11 (ds 15): the scroll gesture replays only when an answer OPENS a new section - never after the screen's
         last question (nothing new to scroll to) */
      /* a section that just opened was display:none when its bubbles were drawn - draw them now */
      muSSBubbles(q.embedIn);
      const sibs = QUESTIONS.filter(x => x.embedIn === q.embedIn);
      if (sibs[sibs.length - 1] !== q) cmSSHint(q.embedIn, 900);
      else { const h = document.getElementById(`s${q.embedIn}-hint-scroll`); if (h) h.remove(); }
      const fb = document.getElementById(`q${q.screen}-feedbox`);
      if (fb) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
  });
}
function cmEmbedCheck(n) {
  const st = quizState[n];
  if (!st || st.done) return;   /* the engine would treat a second press as "next" */
  quizCheck(n);
  const fb = document.getElementById(`q${n}-feedbox`);
  if (fb && !st.done) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  /* Elad 24.11 (ds 13): the first press of צדקתי? in the FIRST section brings the scroll gesture (a resolved answer gets it
     from the resolved handler, which opens the next section) */
  const q = QUESTIONS.find(x => x.screen === n), first = q && QUESTIONS.find(x => x.embedIn === q.embedIn);
  if (q && first === q && !st.done) cmSSHint(q.embedIn, 900);
}
/* on entering a host screen: the drag gesture hint, measured now (visible) */
function cmEmbedEnter(host) {
  QUESTIONS.filter(q => q.embedIn === host && q.type === 'dnd').forEach(q => quizDndHintInit(q.screen));
}

cmScrollBuild();
cmEmbedBuild();

/* ═══ S13 · deck 19+20 - the scroll's own stepper strip (stations 3-4 of c02): station 3 is current until the
   deck-19 question resolves, then 4. The drag hint of the deck-20 question is measured when its section OPENS
   (a locked section is display:none and measures 0). ═══ */
/* this unit: S13 = deck 19-22, the four sections of comp 02's one question (notes "שאלה 1 - סעיף k מתוך 4") */
const M2_SS_STEPS = { 13: { group: 'c02', total: 4, parts: [1019, 1020, 1021, 1022], first: 1 },
  /* 15 / 17: no strip - one question each (Elad 24.11 ds 15 / 17) */
  /* 22: no strip - one question (Elad 24.11 ds 22) */ };
function m2SSStepper(n) {
  const cfg = M2_SS_STEPS[n], host = document.getElementById(`s${n}-stepper`);
  if (!cfg || !host) return;
  const k = cfg.parts.findIndex(s => !(quizState[s] && quizState[s].done));
  const cur = cfg.first + (k < 0 ? cfg.parts.length - 1 : k);
  if (!host.firstChild) host.innerHTML = quizStepperHTML({ step: { group: cfg.group, index: cur, total: cfg.total } });
  quizStepperPaint(host.querySelector('.qstepper'), cfg.group, cur);
}
function m2SSEnter(n) {
  m2SSStepper(n);
  const host = document.getElementById(`s${n}`);
  if (host && typeof decorateBubbles === 'function') requestAnimationFrame(() => decorateBubbles(host));
  cmScrollEnter(n);
  cmEmbedEnter(n);
}
/* chain onto the resolved hooks cmEmbedBuild installed: repaint the strip; when a part opens the next section,
   give its drag the gesture once it is visible */
Object.entries(M2_SS_STEPS).forEach(([n, cfg]) => {
  n = Number(n);
  cfg.parts.forEach((s, i) => {
    const before = window[`s${s}Resolved`];
    window[`s${s}Resolved`] = () => {
      if (before) before();
      m2SSStepper(n);
      /* a section that just opened was display:none when its bubbles were drawn - draw them now (S35's closing) */
      const host = document.getElementById(`s${n}`);
      if (host && typeof decorateBubbles === 'function') requestAnimationFrame(() => { decorateBubbles(host); muPaintCharacters(host); });
      const next = cfg.parts[i + 1];
      const nq = next && QUESTIONS.find(q => q.screen === next);
      if (nq && nq.type === 'dnd') setTimeout(() => quizDndHintInit(next), 400);
    };
  });
});


/* ═══ S24 · deck 41 · match by drawing LINES (notes: "מתיחת קווים ... קיים כבר בצורה טובה") - materials-climate-02 S4's approved
   logic (m2Line*), re-made for a scroll section: click a property, then its test (or the other way round) and a line joins
   them; a test holds ONE line (a new join takes it over). TWO attempts (Elad 24.11); צדקתי? opens when all three are joined. Final = every
   line ✓/✗; when not all right the correct joins are shown, with the toggle back to the learner's own lines. Done -> the
   scroll opens the next section (cmSS['L41'].done). ═══ */
const MU_LN_KEY = ['energy', 'water', 'wear'];
const MU_LN_FB = '<p>لكلّ خاصية هندسية يوجد اختبار ملائم يتيح<br>استنتاج بيانات عن المادة، واتّخاذ قرار بشأن استخدامها<br>في عملية الإنتاج.</p>';
const MU_LN_MAX = 1;   /* client QA 29.11 (ds 24 סעיף ב): ONE attempt - three pairs, and a retry that keeps the right joins gives the rest away (was 2, 24.11) */
const muLn = { pick: null, map: {}, done: false, showing: 'mine', tries: 0, locked: {} };   /* Elad 24.11 (ds 24): TWO attempts */
function muLnEnter() { requestAnimationFrame(() => muLnDraw(muLn.showing === 'key' ? muLnKeyMap() : null)); }
function muLnKeyMap() { const m = {}; MU_LN_KEY.forEach((t, i) => { m[i] = t; }); return m; }
function muLnPick(kind, el) {
  if (muLn.done || el.disabled) return;
  const fb0 = document.getElementById('ln41-feedbox'); if (fb0 && muLn.tries) { fb0.className = 'quiz-feedbox'; fb0.innerHTML = ''; }
  document.querySelectorAll('#ln41 .is-held').forEach(e => e.classList.remove('is-held'));
  if (!muLn.pick || muLn.pick.kind === kind) { muLn.pick = { kind, el }; el.classList.add('is-held'); return; }
  const item = kind === 'i' ? el : muLn.pick.el, target = kind === 't' ? el : muLn.pick.el;
  if (muLn.locked[item.dataset.i]) return;   /* a join marked ✓ on the retry stays */
  Object.keys(muLn.map).forEach(k => { if (muLn.map[k] === target.dataset.t && !muLn.locked[k]) delete muLn.map[k]; });   /* one line per test */
  muLn.map[item.dataset.i] = target.dataset.t;
  muLn.pick = null;
  muLnDraw();
  const chk = document.getElementById('ln41-check');
  if (chk) chk.disabled = ![0, 1, 2].every(i => muLn.map[i]);
}
function muLnDraw(map) {
  const board = document.getElementById('ln41-board'), svg = document.getElementById('ln41-svg');
  if (!board || !svg || !board.offsetParent) return;
  const k = stageScale(), br = board.getBoundingClientRect(), use = map || muLn.map;
  svg.setAttribute('viewBox', `0 0 ${br.width / k} ${br.height / k}`);
  let out = '';
  const taken = Object.values(use);
  document.querySelectorAll('#ln41 .mu-lt').forEach(t => t.classList.toggle('is-joined', taken.includes(t.dataset.t)));
  document.querySelectorAll('#ln41 .mu-li').forEach(it => {
    const i = it.dataset.i, t = use[i];
    it.classList.toggle('is-joined', !!t);
    if (!t) return;
    const tg = document.querySelector(`#ln41 .mu-lt[data-t="${t}"]`);
    const a = it.getBoundingClientRect(), b = tg.getBoundingClientRect();
    /* RTL: the properties sit on the RIGHT, the tests on the LEFT - from the property's left edge to the test's right edge */
    const x1 = (a.left - br.left) / k, y1 = (a.top + a.height / 2 - br.top) / k;
    const x2 = (b.right - br.left) / k, y2 = (b.top + b.height / 2 - br.top) / k;
    const cls = muLn.done ? (t === MU_LN_KEY[i] ? 'is-ok' : 'is-bad') : (muLn.locked[i] ? 'is-ok' : '');
    out += `<line class="mu-line ${cls}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>` +
      `<circle class="mu-line-end ${cls}" cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="5"/><circle class="mu-line-end ${cls}" cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="5"/>`;
  });
  svg.innerHTML = out;
}
window.addEventListener('resize', () => requestAnimationFrame(() => muLnDraw(muLn.showing === 'key' ? muLnKeyMap() : null)));
function muLnMarks(map) {
  document.querySelectorAll('#ln41 .mu-li').forEach((it, i) => { const ok = map[i] === MU_LN_KEY[i]; it.classList.toggle('mark-ok', ok); it.classList.toggle('mark-bad', !ok); });
}
function muLnCheck() {
  if (muLn.done) return;
  muLn.tries++;
  const right = [0, 1, 2].filter(i => muLn.map[i] === MU_LN_KEY[i]).length, all = right === 3;
  /* Platform layer (70-platform.js): report this check - BEFORE any marking, while the joins are the learner's own.
     Guarded: the core runs without the layer. */
  if (typeof onLineAnswered === 'function') {
    try { onLineAnswered(Object.assign({}, muLn.map), all, all || muLn.tries >= MU_LN_MAX); } catch (e) { console.error('[xAPI] onLineAnswered', e); }
  }
  if (!all && muLn.tries < MU_LN_MAX) {   /* the retry: right joins keep a ✓ and lock, wrong ones go and the learner joins again */
    const box = document.getElementById('ln41-feedbox');
    box.className = 'quiz-feedbox is-wrong';
    box.innerHTML = `<div class="scq-fb-title">${right > 0 ? 'الإجابة صحيحة جزئيًا. حاوِلوا مجدّدًا!' : 'الإجابة غير صحيحة. حاوِلوا مجدّدًا!'}</div>`;
    [0, 1, 2].forEach(i => { if (muLn.map[i] === MU_LN_KEY[i]) muLn.locked[i] = true; else delete muLn.map[i]; });
    document.querySelectorAll('#ln41 .mu-li').forEach((it, i) => { it.classList.toggle('mark-ok', !!muLn.locked[i]); it.classList.remove('mark-bad'); it.disabled = !!muLn.locked[i]; });
    document.querySelectorAll('#ln41 .mu-lt').forEach(t => { t.disabled = Object.keys(muLn.locked).some(i => MU_LN_KEY[i] === t.dataset.t); });
    muLnDraw();
    const chk = document.getElementById('ln41-check'); if (chk) chk.disabled = true;
    box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    if (typeof onUnitState === 'function') onUnitState(true);   /* platform: the retry's locks are state */
    return;
  }
  muLn.done = true;
  document.querySelectorAll('#ln41 .mu-li, #ln41 .mu-lt').forEach(b => { b.disabled = true; });
  const box = document.getElementById('ln41-feedbox');
  const title = all ? 'صحيح جدًا!' : (right > 0 ? FB_PARTIAL_FINAL : FB_FINAL_NONCHOICE);
  box.className = 'quiz-feedbox ' + (all ? 'is-correct' : 'is-wrong');
  box.innerHTML = `<div class="scq-fb-title">${title}</div><div class="fb-body">${MU_LN_FB}</div>` +
    (all ? '' : '<button type="button" class="fb-answer-toggle" onclick="muLnToggle(this)">الانتقال إلى إجابتي</button>');
  if (all) { muLnMarks(muLn.map); muLnDraw(); } else { muLn.showing = 'key'; muLnMarks(muLnKeyMap()); muLnDraw(muLnKeyMap()); muLnOk(); }
  const chk = document.getElementById('ln41-check'); if (chk) chk.disabled = true;
  cmSS.L41 = { done: true };
  cmSSReveal(24); cmSSGate(24); cmSSHint(24, 900);
  box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  if (typeof onUnitState === 'function') onUnitState(true);   /* platform: the verdict is committed - flush after the last commitment (§8.3) */
}
function muLnOk() { document.querySelectorAll('#ln41 .mu-line, #ln41 .mu-line-end').forEach(l => { l.classList.remove('is-bad'); l.classList.add('is-ok'); }); }
function muLnToggle(btn) {
  if (muLn.showing === 'key') { muLn.showing = 'mine'; muLnMarks(muLn.map); muLnDraw(); btn.textContent = 'الانتقال إلى الإجابة الصحيحة'; }
  else { muLn.showing = 'key'; muLnMarks(muLnKeyMap()); muLnDraw(muLnKeyMap()); muLnOk(); btn.textContent = 'الانتقال إلى إجابتي'; }
}

/* pictures on hidden screens decode on load, so a screen's pictures are ready before it opens (22.11) */
window.addEventListener('load', () => {
  document.querySelectorAll('img').forEach(img => { if (img.decode) img.decode().catch(() => {}); });
});
