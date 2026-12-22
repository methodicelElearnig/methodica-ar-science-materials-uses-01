'use strict';
/* methodica-ar-science-materials-uses-01-03 - רכיב 3 מתוך 7 · זמן תרגול 2 · שקופיות 24-29. CONFIGURATION ONLY (shared ../unit-js/).
 */
window.PART_CONFIG = { start: 14, end: 17, next: "../methodica-ar-science-materials-uses-01-04/", prev: "../methodica-ar-science-materials-uses-01-02/" };

var COMPONENT_SLUG = 'methodica-ar-science-materials-uses-01-03';
var COMPONENT_ID = 3;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-science-materials-uses-01-03';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-science-materials-uses-01-03.json?v=2026122202ar';   // ?v= = the pages' (guide §9, 14.12.26)

/* ═══════════════════ the catalogue map (metadata/methodica-ar-science-materials-uses-01-03.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/CATALOGUE-MAP.md;
   _test/verify-metadata.js holds every entry against the catalogue. A component's opening screen
   belongs to its first item (the catalogue's informationToBot quotes it there). */

/* screen -> [item suffix, page within the item]; null = no catalogue item */
var SCREEN_TO_SUBCONTENT = {
  14: ['001', 1],     // transition: "answer every section right to go on"
  15: ['001', 2],     // fire-proof knee pads - one scroll, 1025 + 1026 (XAPI_STOP)
  16: ['002', 1],     // transition: a harder question
  17: ['002', 2]      // Ella's knitted dolls - one scroll, 1028 + the drag 1029
};

/* engine question screen (QUESTIONS, incl. the embedded pseudo screens) -> [item, question key] */
var XAPI_QMAP = {
  1025: ['001', 'q1'],
  1026: ['001', 'q2'],
  1028: ['002', 'q1'],
  1029: ['002', 'q2']    // dnd -> Kata sequencing
};

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = { '001': 1, '002': 1 };

/* s14: "answer every section right to go on" - the promise is item 001's two sections. Below it, the
   forward click off s15 ends the component there (Kata recommendedAfterFail -> 02); the harder
   question (002, s16-s17) is not shown. (s14 says two sections since 30.11.26 - MOE QA - as s15 and the catalogue.) */
var PART_PASS = { need: 2, sets: [['001/q1'], ['001/q2']] };
var XAPI_STOP = { at: 15, need: PART_PASS.need, sets: PART_PASS.sets };
