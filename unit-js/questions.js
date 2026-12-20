'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-science-materials-uses-01 - question configs (יעד 15 שיקולים בבחירת חומר)
   ONE array for the whole unit; each component builds only its own range (window.PART_CONFIG).
   Copy, keys and feedback come from docs/forensics/slides-*.md (deck XML + render, never inferred).
   Popup line breaks = docs/forensics/popup-lines-all.md (PowerPoint render). Deck contradictions are
   built to the self-consistent reading and listed in docs/OPEN-QUESTIONS-comp0N.md.
   ═══════════════════════════════════════════════════════════════════ */

/* the house final title on every non-choice question (producer 04.11, גורף) */
const FB_FINAL_NONCHOICE = 'الإجابة غير صحيحة. الإجابة الصحيحة تظهر الآن.';

/* ═══ component 01 · ללמוד משהו חדש · deck slides 3-16 ═══════════════ */

/* deck 6: the feedback body (both popups; the wrong one breaks "אך" onto the last line) */
const S3_FB_OK = `<p>الخصائص الهندسية هي خصائص يمكن قياسها كمّيًا والمقارنة بين الموادّ المختلفة.<br>الصفات مثل «الجمال» أو «المظهر الفاخر» تعتمد على<br>الانطباع الشخصي.<br>وقد تؤثّر هي أيضًا في اختيار مادة المنتج،<br>لكنّها لا تُعدّ خصائص هندسية.</p>`;
const S3_FB_NO = `<p>الخصائص الهندسية هي خصائص يمكن قياسها كمّيًا والمقارنة بين الموادّ المختلفة.<br>الصفات مثل «الجمال» أو «المظهر الفاخر» تعتمد على<br>الانطباع الشخصي.<br>وقد تؤثّر هي أيضًا في اختيار مادة المنتج، لكنّها <br>لا تُعدّ خصائص هندسية.</p>`;

/* the PopupPage hotspot marker (deck "hotspot (Pulsing)"): a light-blue disc; picked = subject ring;
   answered = ✓ on green / ✗ on red INSIDE the disc, as the deck draws the key */
const MU_HS_MARK = (cx, cy) => `<circle class="mu-hs-ring" cx="${cx}" cy="${cy}" r="16"/>
  <circle class="mu-hs-dot" cx="${cx}" cy="${cy}" r="14"/>
  <path class="mu-hs-tick" d="M ${cx - 6.5} ${cy} l 4.5 4.8 l 8.5 -9.6"/>
  <path class="mu-hs-x" d="M ${cx - 5} ${cy - 5} l 10 10 M ${cx + 5} ${cy - 5} l -10 10"/>`;
const muHsG = (screen, id, aria, hit, mark) => `<g class="scq-opt mu-hs" data-id="${id}" role="radio" aria-checked="false" tabindex="0" aria-label="${aria}"
    onclick="quizSelect(${screen}, this)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();quizSelect(${screen}, this);}">
    <rect class="mu-hs-hit" x="${hit[0]}" y="${hit[1]}" width="${hit[2]}" height="${hit[3]}"/>${mark}</g>`;

/* deck 10: the strength bar chart (chart1.xml), REBUILT as live SVG: HDPE 400% / PP 350% / PC 110%,
   y 0-700% step 100. Plot y 20..220 (100% = 200/7 px). direction:ltr on the svg (maven §8ak);
   Hebrew titles carry their own direction="rtl". */
const MU_BAR = (() => {
  const Y = v => 220 - v * 200 / 7;
  const bars = [
    { id: 'hdpe', name: 'HDPE', v: 4, c: '#1F5C82', x: 175, aria: 'عمود بولي إيثيلين صلب (HDPE)، 400%' },
    { id: 'pp', name: 'PP', v: 3.5, c: '#3E7F23', x: 325, aria: 'عمود بولي بروبيلين (PP)، 350%' },
    { id: 'pc', name: 'PC', v: 1.1, c: '#EC8047', x: 475, aria: 'عمود بولي كربونات (PC)، 110%' },
  ];
  const grid = [0, 1, 2, 3, 4, 5, 6, 7].map(k => `<line class="mu-ch-grid" x1="100" x2="550" y1="${Y(k)}" y2="${Y(k)}"/>` +
    `<text class="mu-ch-tick" x="92" y="${Y(k) + 6}" text-anchor="end">${k * 100}%</text>`).join('');
  return `<svg class="mu-chart mu-chart--bar" viewBox="0 0 560 284" role="img" aria-label="مخطّط أعمدة: مقدار الاستطالة بالنسبة المئوية بحسب نوع المادة. بولي إيثيلين صلب (HDPE) 400%، بولي بروبيلين (PP) 350%، بولي كربونات (PC) 110%.">
    ${grid}<line class="mu-ch-axis" x1="100" x2="550" y1="220" y2="220"/>
    <text class="mu-ch-title" direction="rtl" transform="translate(22 120) rotate(-90)" text-anchor="middle">مقدار الاستطالة (بالنسبة المئوية)</text>
    ${bars.map(b => `<rect x="${b.x - 30}" y="${Y(b.v)}" width="60" height="${220 - Y(b.v)}" fill="${b.c}"/>
      <text class="mu-ch-val" x="${b.x}" y="${Y(b.v) - 9}" text-anchor="middle">${Math.round(b.v * 100)}%</text>
      <text class="mu-ch-tick" x="${b.x}" y="244" text-anchor="middle">${b.name}</text>`).join('')}
    <text class="mu-ch-title" direction="rtl" x="325" y="276" text-anchor="middle">نوع المادة</text>
    ${bars.map(b => muHsG(6, b.id, b.aria, [b.x - 70, 14, 140, 206],
      MU_HS_MARK(b.x, b.v > 2 ? Y(b.v) + 24 : (Y(b.v) + 220) / 2))).join('')}
  </svg>`;
})();

/* deck 11: the elasticity line chart (chart2.xml), REBUILT as live SVG: x = מסת המשקולת (גרם) 0-800,
   y = מידת התארכות החומר (מ"מ) 0-10. גומי 0/2/4/6/8, סיליקון 0/1.5/3/4.5/6, בד אלסטי 0/1/1.8/2.5/3.
   Hotspots on each line at 700 g (deck). Hit bands never overlap (QA 10.11 #10). */
const MU_LINE = (() => {
  const X = g => 90 + g * 0.5, Y = v => 230 - v * 21;
  const S = [
    { id: 'rubber', name: 'المطّاط', c: '#1F5C82', v: [0, 2, 4, 6, 8], aria: 'خطّ المطّاط' },
    { id: 'silicone', name: 'السيليكون', c: '#EC8047', v: [0, 1.5, 3, 4.5, 6], aria: 'خطّ السيليكون' },
    { id: 'fabric', name: 'القماش المرن', c: '#3E7F23', v: [0, 1, 1.8, 2.5, 3], aria: 'خطّ القماش المرن' },
  ];
  const at700 = s => (s.v[3] + s.v[4]) / 2;
  const hy = S.map(s => Y(at700(s)));
  const band = [[hy[0] - 18, 36], [hy[1] - 18, 36], [hy[2] - 18, 36]];
  const grid = [0, 2, 4, 6, 8, 10].map(k => `<text class="mu-ch-tick" x="80" y="${Y(k) + 6}" text-anchor="end">${k}</text>`).join('') +
    [0, 200, 400, 600, 800].map(g => `<line class="mu-ch-grid" x1="${X(g)}" x2="${X(g)}" y1="${Y(10)}" y2="230"/>` +
      `<text class="mu-ch-tick" x="${X(g)}" y="254" text-anchor="middle">${g}</text>`).join('');
  return `<svg class="mu-chart mu-chart--line" viewBox="0 0 640 292" role="img" aria-label="رسم بياني خطّي: مقدار استطالة المادة بالملليمترات بحسب كتلة الثقل بالغرامات. يستطيل المطّاط حتى 8 ملم عند 800 غرام، السيليكون حتى 6 ملم، والقماش المرن حتى 3 ملم.">
    <rect class="mu-ch-plot" x="90" y="${Y(10)}" width="400" height="${230 - Y(10)}"/>${grid}
    <line class="mu-ch-axis" x1="90" x2="490" y1="230" y2="230"/><line class="mu-ch-axis" x1="90" x2="90" y1="${Y(10)}" y2="230"/>
    <text class="mu-ch-title" direction="rtl" transform="translate(22 125) rotate(-90)" text-anchor="middle">مقدار استطالة المادة (ملم)</text>
    <text class="mu-ch-title" direction="rtl" x="290" y="284" text-anchor="middle">كتلة الثقل (غرام)</text>
    ${S.map(s => `<polyline class="mu-ch-line" stroke="${s.c}" points="${s.v.map((v, i) => `${X(i * 200)},${Y(v)}`).join(' ')}"/>`).join('')}
    ${S.map((s, i) => `<line x1="508" x2="536" y1="${[60, 110, 160][i]}" y2="${[60, 110, 160][i]}" stroke="${s.c}" stroke-width="3"/>
      <text class="mu-ch-leg" x="632" y="${[60, 110, 160][i] + 6}" text-anchor="end">${s.name}</text>`).join('')}
    ${S.map((s, i) => muHsG(7, s.id, s.aria, [X(700) - 40, band[i][0], 80, band[i][1]], MU_HS_MARK(X(700), hy[i]))).join('')}
  </svg>`;
})();

/* deck 12: the density table (rtl, the plastic type is the first column); the deck's en-dash ranges
   become single hyphens in an LTR isolate so each reads low-high (the RTL cell flipped them) */
const muRng = (a, b) => `<bdi dir="ltr">${b}-${a}</bdi>`;   /* Elad 24.11 (ds 8): the larger number on the LEFT, as the script writes it */
const muHsCell = (id, aria) => `<span class="scq-opt mu-hs mu-hs--cell" data-id="${id}" role="radio" aria-checked="false" tabindex="0" aria-label="${aria}"
    onclick="quizSelect(8, this)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();quizSelect(8, this);}"><svg viewBox="-18 -18 36 36" aria-hidden="true">${MU_HS_MARK(0, 0)}</svg></span>`;
const MU_DENSITY_TABLE = `<table class="car-table mu-density-table">
  <thead><tr><th>نوع البلاستيك</th><th>الكثافة المعتادة (غم/سم³)</th></tr></thead>
  <tbody>
    <tr><td>${muHsCell('hdpe', 'بولي إيثيلين صلب (HDPE)')}بولي إيثيلين صلب (HDPE)</td><td>${muRng('0.94', '0.97')}</td></tr>
    <tr><td>${muHsCell('pp', 'بولي بروبيلين (PP)')}بولي بروبيلين (PP)</td><td>${muRng('0.90', '0.91')}</td></tr>
    <tr><td>${muHsCell('pc', 'بولي كربونات (PC)')}بولي كربونات (PC)</td><td>${muRng('1.20', '1.22')}</td></tr>
  </tbody>
</table>`;
/* the density formula (deck 8 + 12): the approved stacked fraction */
const MU_DENSITY_EQ = `<span class="mu-eq" role="math" aria-label="الكثافة تساوي الكتلة مقسومة على الحجم">الكثافة<span class="mu-eq-op">=</span><span class="fraction fr-inline"><span class="frac-top">الكتلة</span><span class="frac-bottom">الحجم</span></span></span>`;

const MU_POPUP_PHOTO = (src, alt) => `<img class="mu-pop-photo" loading="lazy" src="assets/img/${src}" alt="${alt}" data-zoom>`;   /* Elad 24.11 (ds 7): zoomable */

/* ═══ component 02 shared copy (deck 18-22) ═══ */
const C02 = k => ({ group: 'c02', index: k, total: 4, hideBar: true });   /* the strip is the scroll screen's own (m2SSStepper) */
const S19_FB = `<p>قبل اختيار مادة لمنتج ما، من المهمّ معرفة<br>خصائصها والتأكّد من أنّها تلائم جميع المتطلّبات.</p>`;   /* Elad 24.11 (ds 13): "תכונותיו" down a line */
const S21_FB = `<p>البولي إيثيلين هو المادة التي نسبة استطالتها حتى<br>الانكسار هي الأعلى، وهو أيضًا الأقوى من بين الموادّ<br>الثلاث (وليس البولي كربونات).<br>الزجاج هو المادة التي تسمح بمرور أعلى نسبة <br>من الضوء، ولذلك فهو الأكثر شفافيةً.</p>`;
const S22_FB = `<p>البولي كربونات هو المادة الوحيدة التي تلائم المتطلّبين:<br>فهو أقوى من الزجاج من حيث نسبة الاستطالة حتى<br>الانكسار، وشفّاف مثل الزجاج تقريبًا (%88).</p>`;

/* ═══ component 03 shared copy (deck 24-29) ═══ */
const C03A = k => ({ group: 'c03a', index: k, total: 2, hideBar: true });   /* S15: ירדן, סעיפים א-ב */
const C03B = k => ({ group: 'c03b', index: k, total: 2, hideBar: true });   /* S17: אלה, סעיפים א-ב */
const S26_FB = `<p>المادة الجديدة تنصهر فقط عند درجة حرارة مرتفعة جدًا.<br>لذلك، يجب تسخينها أكثر في مرحلة الصهر، كي يكون بالإمكان<br>صبّها في قالب.</p>`;
const S28_FB = `<p>خيط الأكريليك هو الأقلّ تغيّرًا في الشكل <br>بعد الغسيل.<br>لذلك فهو الخيط الملائم.</p>`;   /* Elad 24.11 (ds 17): "הכי פחות" to line 2 */
const S29_FB = `<p>لفحص ما إذا كان الخيط يحافظ على طوله بعد الغسيل،<br>نقيس أولًا طول العيّنة، نغسلها ونجفّفها،<br>نعيد القياس ونقارن النتائج.<br>هكذا يمكن معرفة ما إذا كان الخيط قد انكمش أو استطال<br>نتيجة الغسيل.</p>`;

/* ═══ component 05 shared copy (deck 35-37) ═══ */
const C05 = k => ({ group: 'c05', index: k, total: 2, hideBar: true });   /* S22: one question, סעיפים א-ב */
const S36_FB = `<p>المعدن القوي لا يضمن بالضرورة الحصول على خوذة جيّدة.<br>من المهمّ أيضًا أن تمتصّ الخوذة طاقة الضربة<br>وأن تكون خفيفة نسبيًا، لتوفير حماية جيّدة<br>واستعمال مريح.</p>`;
const S37_FB = `<p>لا يمكن تحديد أيّ الخوذتين أكثر أمانًا، لأنّ<br>شدة الضربة المطبّقة عليهما في المحاكاة تختلف <br>بين الخوذتين.<br>للمقارنة بينهما والوصول إلى نتيجة موثوقة، يجب<br>اختبارهما في ظروف متطابقة.</p>`;

/* ═══ component 06 shared copy (peak question, deck 39-44) - no stepper (peak, maven §8ac) ═══ */
const S40_FB = `<p>أرضية حديقة الألعاب يجب أن تمتصّ الضربات، وأن تقاوم <br>التآكل والماء.<br>الشفافية والتوصيل الكهربائي العالي ليستا من الخصائص<br>المطلوبة لأرضية الحديقة.</p>`;
const S42_FB = `<p><strong>البلاط البلاستيكي</strong> حافظ على أعلى نسبة من المساحة<br>السليمة طوال فترة الاختبار.<br>ولذلك، أظهر أكبر مقاومة للتآكل بين<br>الموادّ التي تمّ اختبارها.</p>`;
const S43_FB = `<p>المطّاط هو الخيار الأكثر ملاءمة لأرضية<br>الحديقة، وفقًا للمتطلّبات المحدّدة.<br>فهو يمتصّ %85 من طاقة الضربة، مقابل %65<br>للعشب الاصطناعي و%40 للبلاط البلاستيكي.<br>كما أنّ %77 من مساحة الأرضية بقيت سليمة بعد خمسة<br>أسابيع، ويمتصّ %2 فقط من الماء.</p>`;

/* ═══ component 07 shared copy (second peak question, deck 46-51) ═══ */
const S47_FB = `<p>قد يؤثّر سُمك الواقي في الحماية التي يوفّرها،<br>لكنّه ليس العامل الوحيد.<br>كما تؤثّر الخصائص الهندسية للمادة، مثل المرونة<br>والصلابة، في درجة الحماية.</p>`;
const S48_FB = `<p>واقي السيليكون تحمّل أكبر عدد من السقطات<br>قبل ظهور علامات الضرر عليه.</p>`;
const S49_FB = `<p>يتيح التشغيل بنزع الرقائق إزالة أجزاء من المادة بهدف<br>جعلها ملائمة للشكل المطلوب.</p>`;
const S50_FB = `<p>تضمّنت تجربة سامي اختبار واقيات مصنوعة من موادّ مختلفة، دون<br>التمييز بين سُمك المادة. يمكن استنتاج نوع المادة<br>الأكثر مقاومةً، لكن يجب إجراء اختبارات أخرى<br>تتم فيها المقارنة بين واقيات من نفس المادة وبسماكات مختلفة.</p>`;

const QUESTIONS = [
  /* ═══ screen 1 · deck slide 4 · SingleChoiceQuestion (+ photo) ═══
     Notes: "ללא רמז וללא משוב. הלומד רואה רק אם התשובה שלו היתה נכונה או שגויה." -> no hint, `fb: null`
     (the options are marked, nothing opens). Attempts not stated -> ONE (the marks show the key at once;
     OPEN-QUESTIONS-comp01 #3). KEY = option 3 (the green pill on the render). Options in the rendered
     order, no period. The deck has no gap before the bold question - the 15.11 standing empty line. */
  {
    screen: 1,
    type: 'single',
    secClass: 'mu-s1',
    stem: `<p><span class="tra-nl" data-t="0.1">قرّرت ياسمين أن تتولّى مهمّة!</span><br><span class="tra-nl" data-t="2.5">تريد تصميم واقيات ركبة جديدة، تكون <strong>قوية ومرنة وخفيفة.</strong></span><br><span class="tra-nl" data-t="7.8">هيا نساعدها في عملية التصميم.</span></p>
      <p class="mu-ask"><strong>برأيكم، كيف يُفضَّل أن تختار ياسمين الموادّ لصناعة الواقيات؟</strong></p>`,
    content: `<img class="mu-q-photo" loading="lazy" data-no-zoom src="assets/img/yarden-design.jpg" alt="فتاة تجلس بجانب طاولة عمل، تفحص واقي ركبة وتحضّر رسومات أولية لتصميم واقٍ محسّن. توجد على الطاولة مخطّطات وأدوات عمل وحاسوب يعرض نماذج لواقيات الركبة.">`,
    options: [
      { id: 'a', html: 'اختيار المادة الأكثر صلابةً، لتكون الواقيات قوية والمنتج عالي الجودة ومتينًا' },
      { id: 'b', html: 'اختيار المادة الأكثر مرونةً، حتى لا تعيق الواقيات الحركة وتكون مريحة' },
      { id: 'c', html: 'دراسة خصائص موادّ مختلفة واختيار ما يلائم متطلّبات المنتج' },
      { id: 'd', html: 'اختيار مواد خفيفة قدر الإمكان، حتى لا تثقل الواقيات حركة المتزلّجين' },
    ],
    correct: 'c',
    maxAttempts: 1,
    hintPolicy: 'none',
    fb: null,
  },

  /* ═══ screen 3 · deck slide 6 · MultipleChoiceQuestion (multi-select) ═══
     Notes: "כפתור רמז פעיל תמיד" -> hint from the start. KEY = חוזק, קשיות, מוליכות חשמלית, אלסטיות (the green
     pills = the feedback, which names יופי / מראה יוקרתי as the non-engineering ones). Elad 24.11 (גורף): TWO
     attempts (every multiple choice) - the retry line, then the deck's wrong popup with the answers; a partial pick takes the
     house partial titles. Bodies + breaks = popup-lines (the two break differently at "אך"). */
  {
    screen: 3,
    type: 'multi',
    secClass: 'mu-s3',
    stem: `<p>اختاروا من القائمة جميع الخصائص التي ترونها <strong>خصائص هندسية:</strong></p>`,
    options: [
      { id: 'a', html: 'الجمال' },
      { id: 'b', html: 'القوة' },
      { id: 'c', html: 'الصلابة' },
      { id: 'd', html: 'التوصيل الكهربائي' },
      { id: 'e', html: 'المظهر الفاخر' },
      { id: 'f', html: 'المرونة' },
    ],
    correctSet: ['b', 'c', 'd', 'f'],
    maxAttempts: 1,   /* client QA 29.11 (ds 3): ONE attempt (was two, 24.11) */
    hintPolicy: 'always',
    hint: { body: `<p>أيّ الخصائص يمكن قياسها بتجربة والتعبير عنها بواسطة <strong>أرقام ووحدات قياس؟</strong></p>` },
    fb: {
      retry: 'الإجابة غير صحيحة. حاوِلوا مجدّدًا!',
      correct: { title: 'الإجابة صحيحة!', body: S3_FB_OK },
      wrong:   { title: 'غير دقيق...<br>الإجابات الصحيحة تظهر الآن.', body: S3_FB_NO },
    },
  },

  /* ═══ screens 6-8 · deck slides 10-12 · the hub's three PopupPages (PopupPage Text + PointSelectionHotspot) ═══
     Opened from the deck 9 hub (screen 5) only; forward and back return to it (nextScreen / backScreen).
     Notes: "ניסיון מענה אחד. ללא רמז." Each key = the green mark on the render = the feedback. */

  /* deck 10 · בדיקת חוזק - the bar chart, KEY = HDPE */
  {
    screen: 6,
    type: 'single',
    secClass: 'mu-popup mu-pop-bar',
    stem: `<h2 class="mu-pop-title">اختبار القوة</h2>
      <p><span class="tra-nl" data-t="0.1">لاختيار مادة تلائم متطلّبات واقيات الركبة <strong>القوية،</strong></span> <span class="tra-nl" data-t="4.1">أجرت ياسمين اختبار قوة لثلاثة أنواع من البلاستيك:</span><br><span class="tra-nl" data-t="7.6">بولي إيثيلين صلب (HDPE) وبولي بروبيلين (PP) وبولي كربونات (PC).</span><br><span class="tra-nl" data-t="15.0">شدّت كلّ مادة بقوة تزداد تدريجيًا وفحصت نسبة استطالتها المئوية حتى تنكسر.</span></p>
      <p class="mu-ask"><strong><span class="tra-nl" data-t="21.3">النتائج معروضة في الرسم البياني.</span><br><span class="tra-nl" data-t="23.3">اختاروا من الرسم البياني العمود الذي يمثّل المادة الأقوى:</span></strong></p>
      <div class="mu-chart-box">${MU_BAR}</div>`,
    content: MU_POPUP_PHOTO('test-strength.jpg?v=2026122001ar', 'فتاة في مختبر تشدّ عيّنة بلاستيك في جهاز اختبار الشدّ. تظهر على اللوح خلفها عبارة: اختبار شدّ البلاستيك.'),
    options: [],
    correct: 'hdpe',
    maxAttempts: 1,
    hintPolicy: 'none',
    backScreen: 5, nextScreen: 5,
    fb: {
      correct: { title: 'صحيح جدًا!', body: `<p><strong>البولي إيثيلين الصلب (HDPE)</strong> هو المادة التي استطالت<br>بأكبر درجة قبل أن تنكسر.<br>لذلك فهو المادة الأقوى.</p>` },
      wrong:   { title: 'الإجابة غير صحيحة.', body: `<p><strong>البولي إيثيلين الصلب (HDPE)</strong> هو المادة التي استطالت<br>بأكبر درجة قبل أن تنكسر.<br>لذلك فهو المادة الأقوى.</p>` },
    },
  },

  /* deck 11 · בדיקת אלסטיות - the line chart, KEY = גומי (top line). The deck's "התדובה" is built as
     התשובה and the stray ")" closing "(אלסטי) ביותר)" as a period (OPEN-QUESTIONS-comp01 #11). */
  {
    screen: 7,
    type: 'single',
    secClass: 'mu-popup mu-pop-line',
    stem: `<h2 class="mu-pop-title">اختبار المرونة</h2>
      <p><span class="tra-nl" data-t="0.1">لاختيار مادة تلائم متطلبات واقيات الركبة <strong>المرنة،</strong></span> <span class="tra-nl" data-t="4.2">أجرت ياسمين اختبار مرونة لثلاث موادّ: قماش مرن، سيليكون ومطّاط.</span><br><span class="tra-nl" data-t="10.8">علّقت على الموادّ أثقالًا ذات كتل تزداد تدريجيًا، وقاست مقدار استطالة كلّ مادة بالملليمترات.</span></p>
      <p class="mu-ask"><strong><span class="tra-nl" data-t="17.8">اختاروا من الرسم البياني الخطّ الذي يمثل المادة الأكثر مرونةً:</span></strong></p>
      <div class="mu-chart-box">${MU_LINE}</div>`,
    content: MU_POPUP_PHOTO('test-elasticity.jpg?v=2026122001ar', 'فتاة في مختبر تعلّق أثقالًا على ثلاثة أشرطة تحمل الأسماء: مطّاط، سيليكون، قماش مرن.'),
    options: [],
    correct: 'rubber',
    maxAttempts: 1,
    hintPolicy: 'none',
    backScreen: 5, nextScreen: 5,
    fb: {
      correct: { title: 'صحيح جدًا!', body: `<p>تمدّد <strong>المطّاط</strong> أكثر من الموادّ الأخرى عند التأثير<br>عليها بقوة متساوية.<br>لذلك فهو المادة الأكثر مرونةً.</p>` },
      wrong:   { title: 'الإجابة غير صحيحة.<br>الإجابة الصحيحة تظهر الآن.', body: `<p>تمدّد <strong>المطّاط</strong> أكثر من الموادّ الأخرى عند التأثير<br>عليها بقوة متساوية.<br>لذلك فهو المادة الأكثر مرونةً.</p>` },
    },
  },

  /* deck 12 · בדיקת צפיפות - the table rows, KEY = פוליפרופילן (PP). The two extra hotspot ellipses under
     the table (deck leftovers) are not built. */
  {
    screen: 8,
    type: 'single',
    secClass: 'mu-popup mu-pop-table',
    stem: `<h2 class="mu-pop-title">اختبار الكثافة</h2>
      <p><span class="tra-nl" data-t="0.1">لاختيار مادة تلائم متطلبات واقيات الركبة <strong>الخفيفة،</strong></span> <span class="tra-nl" data-t="4.0">أجرت ياسمين اختبار كثافة لثلاثة أنواع من البلاستيك:</span><br><span class="tra-nl" data-t="7.7">بولي إيثيلين صلب (HDPE) وبولي بروبيلين (PP) وبولي كربونات (PC).</span><br><span class="tra-nl" data-t="15.2">*كلّما انخفضت الكثافة، كانت المادة أخفّ.</span><br><span class="tra-nl" data-t="18.7">قاست كتلة وحجم كلّ مادة، وحسبت منهما كثافتها:</span></p>
      <p class="mu-eq-row"><span class="tra-nl" data-t="24.3">${MU_DENSITY_EQ}</span></p>
      <p class="mu-ask"><strong><span class="tra-nl" data-t="27.3">اقرؤوا النتائج التي حصلت عليها ياسمين في الجدول وحدّدوا: ما المادة الأخفّ؟</span></strong></p>
      ${MU_DENSITY_TABLE}`,
    content: MU_POPUP_PHOTO('test-density.jpg?v=2026122001ar', 'فتاة في مختبر تضع مكعّبًا على ميزان إلكتروني. أمامها ثلاثة مكعّبات بلاستيكية تحمل ملصقات: بولي بروبيلين، بولي إيثيلين صلب، وبولي كربونات.'),
    options: [],
    correct: 'pp',
    maxAttempts: 1,
    hintPolicy: 'none',
    backScreen: 5, nextScreen: 5,
    fb: {
      correct: { title: 'صحيح جدًا!', body: `<p><strong>البولي بروبيلين</strong> هو الأقلّ كثافةً.<br>ولذلك، فهو أخفّ أنواع البلاستيك<br>من بين الأنواع الثلاثة.</p>` },
      wrong:   { title: 'الإجابة غير صحيحة.', body: `<p><strong>البولي بروبيلين</strong> هو الأقلّ كثافةً.<br>ولذلك، فهو أخفّ أنواع البلاستيك<br>من بين الأنواع الثلاثة.</p>` },
    },
  },

  /* ═══ component 02 · זמן תרגול · deck slides 18-22 ═════════════════
     ONE question in four sections (א-ד) on ONE scroll screen (S13; notes "+ גלילה", the deck draws the scroll bar).
     Each section is an engine question embedded in the scroll (`embedIn: 13`, pseudo screens 1019-1022); the strip
     shows "סעיף k מתוך 4" (notes; the deck's 6-station "שאלה 4" strip is a pasted placeholder). */

  /* deck 19 · סעיף א · SingleChoiceQuestion · KEY option 4 (green ring = the feedback). Hint after the first mistake
     (notes); attempts not stated -> 2 (house default with a hint after the first wrong). */
  {
    screen: 1019, embedIn: 13, step: C02(1), type: 'single', secClass: 'mu-q19',
    stem: `<p class="mu-ask"><strong>أ. لو كنتم تصمّمون الخزانة، أيّة مادة تختارون لبابِها؟</strong></p>`,
    options: [
      { id: 'a', html: 'الزجاج، لأنّه شفّاف ويتيح رؤية المعدّات داخل الخزانة' },
      { id: 'b', html: 'البلاستيك الشفّاف، لأنّه قد يتحمّل اصطدام الكرات به' },
      { id: 'c', html: 'الفولاذ، لأنّه يتحمّل الاصطدامات ويحمي الخزانة من الكرات' },
      { id: 'd', html: 'لا يمكن الجزم، لأنه يجب فحص خصائص الموادّ قبل الاختيار' },
    ],
    correct: 'd',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>هل يمكن اختيار المادة بناءً على ما نخمّنه بشأنها، أم يجب اختبار خصائصها؟</p>` },
    fb: {
      retry: 'الإجابة غير صحيحة. حاوِلوا مجدّدًا!',
      correct: { title: 'صحيح جدًا!', body: S19_FB },
      wrong:   { title: 'الإجابة غير صحيحة. الإجابة الصحيحة تظهر الآن.', body: S19_FB },
    },
  },

  /* deck 20 · סעיף ב · MultipleChoiceQuestion · KEY options 2 + 4 (green frames = the feedback). Hint after the first
     mistake; 2 attempts; a partial pick takes the house partial titles. The correct / wrong bodies differ in the
     חוזק sentence (deck) - both built as written. The red text of option 4 in the XML is a leftover mark. */
  {
    screen: 1020, embedIn: 13, step: C02(2), type: 'multi', secClass: 'mu-q20',
    stem: `<p class="mu-ask"><strong>ب. حدّدوا جميع الاختبارات التي تساعد على فحص قوة الموادّ الممكنة وشفافيتها:</strong></p>`,
    options: [
      { id: 'a', html: 'خدش سطح المادة وفحص ما إذا كانت تترك عليه علامة' },
      { id: 'b', html: 'تطبيق قوة أو شدّ على المادة وفحص متى تتشوّه أو تنكسر' },
      { id: 'c', html: 'قياس كتلة وحجم المادة لحساب كثافتها' },
      { id: 'd', html: 'فحص نسبة الضوء الذي يمرّ عبر المادة' },
    ],
    correctSet: ['b', 'd'],
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>أيّ الاختبارات تكشف ما إذا كان يمكن الرؤية عبر المادة وما إذا كانت تتحمّل القوة المؤثّرة عليها؟</p>` },
    fb: {
      retry: 'الإجابة غير صحيحة. حاوِلوا مجدّدًا!',
      correct: { title: 'صحيح جدًا!', body: `<p>لفحص <strong>الشفافية</strong>، نقيس نسبة الضوء الذي <br>يمرّ عبر المادة.<br>لفحص <strong>القوة،</strong> نطبّق على المادة قوة أو شدًّا،<br>ونفحص متى تتشوّه أو تنكسر.<br>الاختبارات الأخرى تفحص خصائص مختلفة لا <br>ترتبط بمتطلّبات المنتج.</p>` },
      wrong:   { title: 'غير دقيق...<br>الإجابة الصحيحة تظهر الآن.', body: `<p>لفحص <strong>الشفافية</strong>، نقيس نسبة الضوء<br>الذي يمرّ عبر المادة.<br>لفحص <strong>القوة</strong>، نطبّق على المادة قوة، ونفحص ما إذا <br>كانت تتشوّه أو تنكسر.<br>الاختبارات الأخرى تفحص خصائص مختلفة لا <br>ترتبط بمتطلّبات المنتج.</p>` },
    },
  },

  /* deck 21 · סעיף ג · TrueFalseQuestion · KEY 1 = לא נכון, 2 = נכון (the marks = the chart data = the feedback).
     Notes: ONE attempt, one feedback after both rows, no hint. */
  {
    screen: 1021, embedIn: 13, step: C02(3), type: 'statement', listClass: 'mu-stmt21',
    stem: `<p class="mu-ask"><strong>ج. تأمّلوا مخطّطات الأعمدة التي أمامكم وأجيبوا: صحيح أم غير صحيح.</strong></p>`,
    statements: [
      { text: 'المادة التي تستطيل بأكبر مقدار قبل الانكسار هي البولي كربونات.', correct: 'false' },
      { text: 'المادة الأكثر شفافيةً هي الزجاج.', correct: 'true' },
    ],
    maxAttempts: 1,
    hintPolicy: 'none',
    fb: { correct: { title: 'صحيح جدًا!', body: S21_FB }, wrong: { title: 'الإجابة غير صحيحة. الإجابة الصحيحة تظهر الآن.', body: S21_FB } },
  },

  /* deck 22 · סעיף ד · the notes name "Dropdown Question"; the slide draws three pills, two of them "פוליקרבונט" (the third
     material is missing). Built to the notes' template with the three materials of the charts - פוליאתילן / פוליקרבונט /
     זכוכית - KEY פוליקרבונט (the green pill = the feedback). Hint after the first mistake; 2 attempts. The deck's
     "אחזו" is built as אחוז, the stray "ו" after the colon and the stray "." line are dropped (OPEN-QUESTIONS-comp02). */
  {
    screen: 1022, embedIn: 13, step: C02(4), type: 'dropdown', secClass: 'mu-q22',
    stem: `<p>بحسب المعطيات الظاهرة في المخطّطات، أيّة مادة تلائم بناء الخزانة، مع الأخذ بعين الاعتبار جميع المتطلّبات (خزانة قوية وشفّافة)؟</p>
      <p class="mu-ask"><strong>د. اختاروا الإجابة الأكثر ملاءمة:</strong></p>`,
    sentence: ['', ''],
    blanks: [{ pool: ['بولي إيثيلين', 'بولي كربونات', 'زجاج'], placeholder: 'اختاروا إجابة', correct: 'بولي كربونات' }],
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>تأمّلوا المخطّطين وافحصوا أيّة مادة تتميّز بقوة جيّدة وبشفافية جيّدة معًا؟</p>` },
    fb: {
      retry: 'الإجابة غير صحيحة. حاوِلوا مجدّدًا!',
      correct: { title: 'صحيح جدًا!', body: S22_FB },
      wrong:   { title: FB_FINAL_NONCHOICE, body: S22_FB },
    },
  },

  /* ═══ component 03 · זמן תרגול 2 · deck slides 24-29 ═════════════════
     Two scroll screens: S15 = deck 25-26 (ירדן, notes "+ גלילה"), S17 = deck 28-29 (אלה; the deck draws the scroll bar).
     Embedded engine questions 1025 / 1026 and 1028 / 1029. */

  /* deck 25 · סעיף א · SingleChoiceQuestion · KEY ליאו (green = the feedback). Hint from the start (notes). 2 attempts. */
  {
    screen: 1025, embedIn: 15, step: C03A(1), type: 'single', secClass: 'mu-q25',
    stem: `<p class="mu-ask"><strong>أ. أيّ الأصدقاء يطرح ادّعاءً يتعلّق بالمتطلّب الجديد؟</strong></p>`,
    options: [ { id: 'a', html: 'مروة' }, { id: 'b', html: 'أمجد' }, { id: 'c', html: 'رائد' }, { id: 'd', html: 'شادي' } ],
    correct: 'b',
    maxAttempts: 2,
    hintPolicy: 'always',
    hint: { body: `<p>أيّ الأصدقاء يقترح اختيار مادة لها الخاصية اللازمة لمقاومة النار؟</p>` },
    fb: {
      retry: 'الإجابة غير صحيحة. حاوِلوا مجدّدًا!',
      correct: { title: 'صحيح جدًا!', body: `<p>كي تكون واقيات الركبة مقاوِمة للنار، من المهمّ اختيار<br>مادة لا تشتعل بسهولة.<br>ولذلك، ادّعاء أمجد صحيح.</p>` },
      wrong:   { title: 'الإجابة غير صحيحة. الإجابة الصحيحة مُعلَّمة.', body: `<p>كي تكون واقيات الركبة مقاوِمة للنار، من المهمّ اختيار<br>مادة لا تشتعل بسهولة.<br>ولذلك، ادّعاء أمجد صحيح.</p>` },
    },
  },
  /* deck 26 · סעיף ב · SingleChoiceQuestion · KEY option 2. Hint from the start. 2 attempts. */
  {
    screen: 1026, embedIn: 15, step: C03A(2), type: 'single', secClass: 'mu-q26',
    stem: `<p>كي تكون الواقيات مقاوِمة للنار، اختارت ياسمين مادة جديدة لا تنصهر إلا عند درجة حرارة مرتفعة جدًا.</p>
      <p class="mu-ask"><strong>ب. ماذا سيحدث في عملية الصهر عند صناعة الواقيات من المادة الجديدة؟</strong></p>`,
    options: [
      { id: 'a', html: 'يمكن الاستغناء عن مرحلة الصهر' },
      { id: 'b', html: 'ستكون هناك حاجة لتسخينها أكثر في مرحلة الصهر' },
      { id: 'c', html: 'ستنصهر بسرعة أكبر في مرحلة الصهر' },
      { id: 'd', html: 'ستشتعل في مرحلة الصهر' },
    ],
    correct: 'b',
    maxAttempts: 2,
    hintPolicy: 'always',
    hint: { body: `<p>تذكّروا ما يحدث للمادة في مرحلة الصهر، وفي أيّة درجة حرارة تنصهر المادة الجديدة.</p>` },
    fb: {
      retry: 'الإجابة غير صحيحة. حاوِلوا مجدّدًا!',
      correct: { title: 'صحيح جدًا!', body: S26_FB },
      wrong:   { title: 'الإجابة غير صحيحة. الإجابة الصحيحة مُعلَّمة.', body: S26_FB },
    },
  },
  /* deck 28 · סעיף א · SingleChoiceQuestion · KEY חוט אקרילי (10 -> 9, the smallest change). Notes: no hint. 2 attempts. */
  {
    screen: 1028, embedIn: 17, step: C03B(1), type: 'single', secClass: 'mu-q28',
    stem: `<p class="mu-ask"><strong>أ. أيّ خيط يُفضَّل أن تختاره؟</strong></p>`,
    options: [ { id: 'a', html: 'صوف طبيعي' }, { id: 'b', html: 'خيط مخملي' }, { id: 'c', html: 'خيط أكريليك' } ],
    correct: 'c',
    maxAttempts: 1,   /* client QA 29.11 (ds 17, standing): THREE options = ONE attempt */
    hintPolicy: 'none',
    fb: {
      retry: 'الإجابة غير صحيحة. حاوِلوا مجدّدًا!',
      correct: { title: 'صحيح جدًا!', body: S28_FB },
      wrong:   { title: 'الإجابة غير صحيحة.', body: S28_FB },
    },
  },
  /* deck 29 · סעיף ב · OrderedDragAndDropQuestion · four numbered slots, the bank a column beside them in the deck's
     (already mixed) order. KEY = the drawn solved state = the feedback. Hint after the first mistake; 2 attempts. Final
     wrong = the house non-choice title (the deck: "לא בדיוק... התשובה הנכונה מוצגת."). Card 4 is built as typed
     ("...לאורך החוט אחרי" - looks cut, OPEN-QUESTIONS-comp03). */
  {
    screen: 1029, embedIn: 17, step: C03B(2), type: 'dnd', secClass: 'mu-q29', wrapClass: 'mc-order',
    stem: `<p>سأل والد لمى كيف اختبرت مدى انكماش الخيوط عند غسلها.<br>أجابت لمى بأنّها أجرت الاختبار نفسه على جميع الخيوط بالطريقة نفسها.</p>
      <p class="mu-ask"><strong>ب. رتّبوا مراحل الاختبار الذي أجرته على كلّ خيط:</strong></p>`,
    tokens: ['قياس طول عيّنة الخيط بعد الغسيل والتجفيف', 'قياس طول عيّنة الخيط قبل الغسيل', 'المقارنة بين طول الخيط قبل الغسيل وطوله بعد الغسيل', 'غسل وتجفيف العيّنة'],
    layout: `<div class="mc-order-slots">${[0, 1, 2, 3].map(i => `<div class="mc-order-row"><span class="mc-order-num">${i + 1}</span>{{${i}}}</div>`).join('')}</div>`,
    zones: [{ correct: 1 }, { correct: 3 }, { correct: 0 }, { correct: 2 }],
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>فكّروا فيما يجب فعله قبل وضع الخيط في الغسيل، وفي أيّة عملية يمكن تنفيذها فقط بعد أن يجفّ.</p>` },
    fb: {
      retry: 'الإجابة غير صحيحة. حاوِلوا مجدّدًا!',
      correct: { title: 'صحيح جدًا!', body: S29_FB },
      wrong:   { title: FB_FINAL_NONCHOICE, body: S29_FB },
    },
  },

  /* ═══ component 05 · בואו נאתגר את עצמנו · deck slides 35-37 ═════════════════
     ONE scroll screen (S22; notes "+ גלילה", both slides draw the bar): סעיף א (1036) + סעיף ב (1037). */

  /* deck 36 · סעיף א · SingleChoiceQuestion · KEY option 2 (green = the feedback). Notes: no hint. Attempts not stated; the
     wrong title shows the answer -> ONE attempt. Options without a closing period (10.11 standing; the deck types one on
     option 2); "אנרגית" as typed. */
  {
    screen: 1036, embedIn: 22, step: C05(1), type: 'single', secClass: 'mu-q36',
    stem: `<p class="mu-ask"><strong>أ. خمّنوا: هل قوة الغلاف الخارجي للخوذة هي خاصية كافية كي نحدد أنّها آمنة؟</strong></p>`,
    options: [
      { id: 'a', html: 'نعم، لأنّه كلّما زادت قوة غلاف الخوذة قلّ احتمال انكسارها عند التعرّض لضربة' },
      { id: 'b', html: 'لا، لأنّه من المهمّ أيضًا أن تتوفر في الخوذة ككلّ خصائص أخرى: امتصاص طاقة الضربة وكثافة منخفضة' },
      { id: 'c', html: 'نعم، لأنّ المتطلّب الأساسي هو خوذة قوية' },
      { id: 'd', html: 'لا، لأنّ الخوذة يجب أن تكون مرنة أيضًا وتعود إلى شكلها بعد الضربة' },
    ],
    correct: 'b',
    maxAttempts: 2,   /* Elad 24.11 (ds 22): two attempts */
    hintPolicy: 'none',
    fb: { retry: 'الإجابة غير صحيحة. حاوِلوا مجدّدًا!', correct: { title: 'صحيح جدًا!', body: S36_FB }, wrong: { title: 'الإجابة غير صحيحة. الإجابة الصحيحة مُعلَّمة.', body: S36_FB } },
  },
  /* deck 37 · סעיף ב · TrueFalseQuestion · KEY לא נכון. Notes: ONE attempt, the hint button active all the time. */
  {
    screen: 1037, embedIn: 22, step: C05(2), type: 'statement', listClass: 'mu-stmt21',
    stem: `<p class="mu-ask"><strong>ب. حدّدوا ما إذا كانت الجملة التالية صحيحة أم غير صحيحة:</strong></p>`,
    statements: [ { text: 'بناءً على نتائج الاختبار، يمكن الاستنتاج أنّ الخوذة أ أكثر أمانًا من الخوذة ب.', correct: 'false' } ],
    maxAttempts: 1,   /* Elad 24.11 (ds 22 סעיף ב): ONE attempt (section א keeps two) */
    hintPolicy: 'always',
    hint: { body: `<p>افحصوا: هل اختُبرت الخوذتان في الظروف نفسها؟</p>` },
    fb: { retry: 'الإجابة غير صحيحة. حاوِلوا مجدّدًا!', correct: { title: 'صحيح جدًا!', body: S37_FB }, wrong: { title: 'الإجابة غير صحيحة. الإجابة الصحيحة مُعلَّمة.', body: S37_FB } },
  },

  /* ═══ component 06 · שאלת השיא · deck slides 39-44 ═════════════════
     S24 = deck 40-43 on ONE scroll (notes on 40: "גלילה לאורך כל סעיפי השאלה"): 1040 multi, the line matching of deck 41
     (unit.js muLn - not an engine question), 1042 single, 1043 dropdown. No hints (notes), no stepper (peak). Attempts are
     not stated; every wrong popup shows the final state -> ONE attempt each. */

  /* deck 40 · סעיף א · MultipleChoiceQuestion · KEY 1, 2, 5 (ticks = the feedback). */
  {
    screen: 1040, embedIn: 24, type: 'multi', secClass: 'mu-q40',
    stem: `<p class="mu-ask"><strong>أ. اختاروا جميع الخصائص الملائمة:</strong></p>`,
    options: [
      { id: 'a', html: 'القدرة على امتصاص الضربات' }, { id: 'b', html: 'مقاومة الماء' }, { id: 'c', html: 'شفافية عالية' },
      { id: 'd', html: 'التوصيل الكهربائي' }, { id: 'e', html: 'مقاومة التآكل' },
    ],
    correctSet: ['a', 'b', 'e'],
    maxAttempts: 2,   /* Elad 24.11 (גורף): every multiple-choice question gets TWO attempts */
    hintPolicy: 'none',
    fb: { retry: 'الإجابة غير صحيحة. حاوِلوا مجدّدًا!', correct: { title: 'صحيح جدًا!', body: S40_FB }, wrong: { title: 'غير دقيق...<br>الإجابة الصحيحة تظهر الآن.', body: S40_FB } },
  },
  /* deck 42 · סעיף ג · SingleChoiceQuestion · KEY אריחי פלסטיק (84 > 77 > 40 on the graph). The option "דשא סינטטי" is
     built סינתטי, as everywhere else in the deck. */
  {
    screen: 1042, embedIn: 24, type: 'single', secClass: 'mu-q42',
    stem: `<p class="mu-ask"><strong>ج. ما هي المادة الأكثر مقاومةً للتآكل، بحسب المعطيات الظاهرة في الرسم البياني؟</strong></p>`,
    options: [ { id: 'a', html: 'المطّاط' }, { id: 'b', html: 'العشب الاصطناعي' }, { id: 'c', html: 'البلاط البلاستيكي' }, { id: 'd', html: 'لا يمكن معرفة ذلك من الرسم البياني' } ],
    correct: 'c',
    maxAttempts: 2,   /* Elad 24.11 (ds 24): two attempts in every peak section (but 27-א, true/false) */
    hintPolicy: 'none',
    fb: { retry: 'الإجابة غير صحيحة. حاوِلوا مجدّدًا!', correct: { title: 'صحيح جدًا!', body: S42_FB }, wrong: { title: 'الإجابة غير صحيحة.', body: S42_FB } },
  },
  /* deck 43 · סעיף ד · Dropdown Question · KEY גומי (the deck's key; a reviewer comment in the deck challenges it -
     OPEN-QUESTIONS-comp06). "ש" stays glued to the select. Feedback: the deck's "חמש שבועות" is built חמישה (the deck's
     own reviewer fix), "ו־40%" with a plain hyphen. */
  {
    screen: 1043, embedIn: 24, type: 'dropdown', secClass: 'mu-q43',
    stem: `<p class="mu-ask"><strong>د. أكملوا الجملة:</strong></p>`,
    sentence: ['بناءً على نتائج الاختبارات، يمكن الاستنتاج أنّ', '<br>هي المادة الأكثر ملاءمة لتبليط الحديقة.'],   /* Elad 24.11 (ds 24) */
    blanks: [{ pool: ['البلاط البلاستيكي', 'العشب الاصطناعي', 'المطّاط'], placeholder: 'اختاروا', correct: 'المطّاط' }],
    maxAttempts: 1,   /* client QA 29.11 (ds 24 סעיף ד): three options in the dropdown = ONE attempt */
    hintPolicy: 'none',
    fb: { retry: 'الإجابة غير صحيحة. حاوِلوا مجدّدًا!', correct: { title: 'صحيح جدًا!', body: S43_FB }, wrong: { title: 'الإجابة غير صحيحة.<br>الإجابة الصحيحة تظهر الآن.', body: S43_FB } },
  },

  /* ═══ component 07 · שאלת השיא ב · deck slides 46-51 ═════════════════
     S27 = deck 47-50 on ONE scroll (notes on 47). No hints (notes), no stepper (peak). ONE attempt each (48 / 49 show the
     answer in the wrong popup; 47 is binary; 50 not stated - one, as its sisters). */

  /* deck 47 · סעיף א · TrueFalseQuestion with כן / לא · KEY לא. */
  {
    screen: 1047, embedIn: 27, type: 'statement', listClass: 'mu-stmt21 mu-stmt-bare',
    stem: `<p class="mu-ask"><strong>أ. هل يمكن الجزم بأنّ واقي شاشة معيّن يوفّر حماية أفضل لمجرّد أنّه أكثر سُمكًا؟</strong></p>`,
    statements: [ { text: '', correct: 'no', pills: [{ val: 'yes', label: 'نعم' }, { val: 'no', label: 'لا' }] } ],
    maxAttempts: 1,
    hintPolicy: 'none',
    fb: { correct: { title: 'صحيح جدًا!', body: S47_FB }, wrong: { title: 'غير دقيق...', body: S47_FB } },
  },
  /* deck 48 · סעיף ב · SingleChoiceQuestion · KEY סיליקון (10 = the tallest bar). */
  {
    screen: 1048, embedIn: 27, type: 'single', secClass: 'mu-q48',
    stem: `<p class="mu-ask"><strong>ب. أيّة مادة هي الأقوى وفقًا لاختبار سامي؟</strong></p>`,
    options: [ { id: 'a', html: 'البلاستيك الصلب' }, { id: 'b', html: 'البلاستيك المرن' }, { id: 'c', html: 'السيليكون' } ],
    correct: 'c',
    maxAttempts: 1,   /* client QA 29.11 (ds 27): a single answer attempt in every section */
    hintPolicy: 'none',
    fb: { retry: 'الإجابة غير صحيحة. حاوِلوا مجدّدًا!', correct: { title: 'صحيح جدًا!', body: S48_FB }, wrong: { title: 'غير دقيق...<br>الإجابة الصحيحة تظهر الآن.', body: S48_FB } },
  },
  /* deck 49 · סעיף ג · Dropdown Question · KEY עיבוד שבבי. The sentence is bold (deck). */
  {
    screen: 1049, embedIn: 27, type: 'dropdown', secClass: 'mu-q49',
    stem: `<p class="mu-ask"><strong>ج. عند معالجة قطع التوصيل المعدنية</strong></p>`,
    sentence: ['استخدموا', ' لصنع الشكل المطلوب.'],
    blanks: [{ pool: ['التشغيل بنزع الرقائق', 'الصهر', 'الصبّ', 'التقطير'], placeholder: 'اختاروا', correct: 'التشغيل بنزع الرقائق' }],
    maxAttempts: 1,   /* client QA 29.11 (ds 27): a single answer attempt in every section */
    hintPolicy: 'none',
    fb: { retry: 'الإجابة غير صحيحة. حاوِلوا مجدّدًا!', correct: { title: 'صحيح جدًا!', body: S49_FB }, wrong: { title: 'غير دقيق...<br>الإجابة الصحيحة تظهر الآن.', body: S49_FB } },
  },
  /* deck 50 · סעיף ד · SingleChoiceQuestion · KEY מיכל (the badge = the feedback). */
  {
    screen: 1050, embedIn: 27, type: 'single', secClass: 'mu-q50',
    stem: `<p class="mu-ask"><strong>د. أيّ الأصدقاء يطرح ادّعاءً صحيحًا؟</strong></p>`,
    options: [ { id: 'a', html: 'لينا' }, { id: 'b', html: 'سليم' }, { id: 'c', html: 'رامي' } ],
    correct: 'a',
    maxAttempts: 1,   /* client QA 29.11 (ds 27): a single answer attempt in every section */
    hintPolicy: 'none',
    fb: { retry: 'الإجابة غير صحيحة. حاوِلوا مجدّدًا!', correct: { title: 'صحيح جدًا!', body: S50_FB }, wrong: { title: 'غير دقيق...', body: S50_FB } },
  },
];
