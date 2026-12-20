'use strict';
/* methodica-ar-science-materials-uses-01-05 - רכיב 5 מתוך 7 · בואו נאתגר את עצמנו · שקופיות 35-37. CONFIGURATION ONLY (shared ../unit-js/).
 */
window.PART_CONFIG = { start: 21, end: 22, next: "../methodica-ar-science-materials-uses-01-06/", prev: "../methodica-ar-science-materials-uses-01-04/" };

var COMPONENT_SLUG = 'methodica-ar-science-materials-uses-01-05';
var COMPONENT_ID = 5;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-science-materials-uses-01-05';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-science-materials-uses-01-05.json?v=2026122001ar';   // ?v= = the pages' (guide §9, 14.12.26)

/* ═══════════════════ the catalogue map (metadata/methodica-ar-science-materials-uses-01-05.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/CATALOGUE-MAP.md;
   _test/verify-metadata.js holds every entry against the catalogue. A component's opening screen
   belongs to its first item (the catalogue's informationToBot quotes it there). */

/* screen -> [item suffix, page within the item]; null = no catalogue item */
var SCREEN_TO_SUBCONTENT = {
  21: ['001', 1],     // transition
  22: ['001', 2]      // Pete Snell's helmet - one scroll, 1036 + the statement 1037
};

/* engine question screen (QUESTIONS, incl. the embedded pseudo screens) -> [item, question key] */
var XAPI_QMAP = {
  1036: ['001', 'q1']
};

/* statement questions: one Kata true-false PER ROW */
var XAPI_STMT_MAP = {
  1037: [['001', 'q2']]
};

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = { '001': 1 };

/* s21 promises nothing: the MOE default, success at 60 % (MOE 2026-10-08). */
var PART_PASS = null;
var XAPI_PART_PASS = 0.6;
