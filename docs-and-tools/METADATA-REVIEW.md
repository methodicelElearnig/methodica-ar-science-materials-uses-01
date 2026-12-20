# Arabic metadata — review (20.12.2026)

Source: the Arabic metadata Vadim edited in this repo on 20.12.2026 (committed as delivered in `c903e9a`; copy in
`../../metadata-supplied-2026-12-20/`). They are the Hebrew unit's metadata with titles, question texts and answers in
Arabic; `informationToBot` stays Hebrew (as in every Arabic twin). On 20.12.2026 they were:

1. **re-ided** to the Arabic identity (`ac9acf4`): every `id`, `questionId` and `learningUnitId` moved from
   `…/720active/science/materials-uses/01/methodica-science-materials-uses-01…` to
   `…/720/ar/science/materials-uses/01/methodica-ar-science-materials-uses-01…` (= `XAPI_ID_PREFIX`); files renamed.
2. given **Kata's response patterns by Kata's rule** (`correctXapiResponsesPattern`, `xapiInteractionComponents`, right
   after `correctAnswers`) with `docs-and-tools/patterns-by-rule.py`:
   - choice / sequencing: `[correctAnswers joined by "[,]"]`, components `choices` = every answer as `{id, description}`
   - matching: `[source[.]target joined by "[,]"]`, components `source` / `target` = every answer
   - true-false: `["true"]` / `["false"]`, components `null`

   The rule was checked first against Kata's Hebrew unit read on 20.12.2026: **24 of 24 questions rebuilt
   byte-identical** (`python docs-and-tools/patterns-by-rule.py check <Hebrew metadata> <Kata raw unit>`).

## Checks against Kata's Hebrew unit (read 20.12.2026; Kata = Hebrew repo `metadata/` apart from the patterns)

| Check | Result |
|---|---|
| components / items / questions | 7 / 13 / 24, same order |
| `componentPurpose`, `isAssessment`, `isRequired`, `order`, `relativeDifficulty`, `masteryLevel`, `depthLevel`, `estimatedTimeInMinutes`, `cognitiveLevels`, `skills` | equal in all 7 |
| item `contentType`, `mediaFormat` | equal in all 13 |
| `questionType`, number of answers, number of correct answers | equal in all 24 |
| position of the correct answer(s) among the answers (choice, sequencing) | equal to Hebrew in all |
| true/false values | equal to Hebrew (`true` / `false`, not labels) |
| every correct answer is one of the question's answers | yes |
| Hebrew letters in titles, `questionText`, `answers`, `correctAnswers` | none |
| bidi controls (LRM, RLM, isolates) in answers | none |
| `languages` | `["Arabic"]` |
| 03-002 q2 (sequencing) | one order only, as Hebrew |
| the page's right answers = these patterns | `_test/verify-metadata.js` 365/365 |

Only representation differs from Kata: Kata stores a per-question `order` the repo files do not carry (the Hebrew repo
neither), and the patterns (the Hebrew repo keeps them in `_test/kata-patterns.json` only).

Component titles (Vadim's 20.12 wording): 01 تعالوا نتعلم شيئًا جديدًا · 02 وقت التدريب · 03 وقت التدريب 2 ·
04 مهمّة ميدانية · 05 لنتحدَّ أنفسنا · 06 / 07 السؤال الأكبر (06 and 07 share a title, as the Hebrew "שאלת שיא").

`_unit.json` is not sent: the sender runs in parent-unit mode (the Arabic components join the Hebrew unit
`methodica-science-materials-uses-01`, which is never written by this repo). Its `targetSectors` stay as the Hebrew unit's;
Arab sectors are MOE's to add after approval. The unit's `ar` title (`اعتبارات اختيار المادة`) is set later by a title-only
PATCH, on Vadim's word.

## Patterns, Arabic vs Hebrew

| Question | Type | Arabic pattern | Hebrew pattern (Kata) |
|---|---|---|---|
| 01-001/q1 | choice | دراسة خصائص موادّ مختلفة واختيار ما يلائم متطلّبات المنتج | לחקור תכונות של חומרים שונים ולבחור במה שמתאים לדרישות המוצר |
| 01-002/q1 | choice | القوة[,]الصلابة[,]التوصيل الكهربائي[,]المرونة | חוזק[,]קשיות[,]מוליכות חשמלית[,]אלסטיות |
| 01-004/q1 | choice | بولي إيثيلين صلب (HDPE) | פוליאתילן קשיח (HDPE) |
| 01-004/q2 | choice | المطّاط | גומי |
| 01-004/q3 | choice | بولي بروبيلين (PP) | פוליפרופילן (PP) |
| 02-001/q1 | choice | لا يمكن الجزم، لأنه يجب فحص خصائص الموادّ قبل الاختيار | אי אפשר לקבוע כי צריך לבדוק את תכונות החומרים לפני שבוחרים |
| 02-001/q2 | choice | تطبيق قوة أو شدّ على المادة وفحص متى تتشوّه أو تنكسر[,]فحص نسبة الضوء الذي يمرّ عبر المادة | להפעיל כוח או מתיחה על החומר ולבדוק מתי הוא מתעוות או נשבר[,]לבדוק את אחוז האור שעובר דרך חומר |
| 02-001/q3 | true-false | false | false |
| 02-001/q4 | true-false | true | true |
| 02-001/q5 | choice | بولي كربونات | פוליקרבונט |
| 03-001/q1 | choice | أمجد | ליאו |
| 03-001/q2 | choice | ستكون هناك حاجة لتسخينها أكثر في مرحلة الصهر | יהיה צורך לחמם אותו יותר בשלב ההיתוך |
| 03-002/q1 | choice | خيط أكريليك | חוט אקרילי |
| 03-002/q2 | sequencing | قياس طول عيّنة الخيط قبل الغسيل[,]غسل وتجفيف العيّنة[,]قياس طول عيّنة الخيط بعد الغسيل والتجفيف[,]المقارنة بين طول الخيط قبل الغسيل وطوله بعد الغسيل | מדידת אורך דגימת החוט לפני כביסה[,]כיבוס וייבוש הדגימה[,]מדידת אורך דגימת החוט לאחר הכביסה והייבוש[,]השוואה בין אורך החוט לפני הכביסה לאורך החוט אחרי |
| 05-001/q1 | choice | لا، لأنّه من المهمّ أيضًا أن تتوفر في الخوذة ككلّ خصائص أخرى: امتصاص طاقة الضربة وكثافة منخفضة | לא. כי חשוב גם שלקסדה כולה יהיו תכונות נוספות: ספיגת אנרגית הפגיעה וצפיפות נמוכה |
| 05-001/q2 | true-false | false | false |
| 06-001/q1 | choice | القدرة على امتصاص الضربات[,]مقاومة الماء[,]مقاومة التآكل | יכולת בלימת פגיעות[,]עמידות במים[,]עמידות בשחיקה |
| 06-001/q2 | matching | القدرة على امتصاص الضربات[.]نسبة الطاقة التي امتصّتها الأرضية عند الضربة[,]مقاومة الماء[.]نسبة الماء الذي امتصّته المادة[,]مقاومة التآكل[.]نسبة مساحة الأرضية التي بقيت سليمة بعد 5 أسابيع | יכולת בלימת פגיעות[.]אחוז האנרגיה שנבלמה בפגיעה[,]עמידות במים[.]אחוז המים שנספג בחומר[,]עמידות בשחיקה[.]אחוז המשטח שנותר תקין לאחר 5 שבועות |
| 06-001/q3 | choice | البلاط البلاستيكي | אריחי פלסטיק |
| 06-001/q4 | choice | المطّاط | גומי |
| 07-001/q1 | true-false | false | false |
| 07-001/q2 | choice | السيليكون | סיליקון |
| 07-001/q3 | choice | التشغيل بنزع الرقائق | עיבוד שבבי |
| 07-001/q4 | choice | لينا | מיכל |
