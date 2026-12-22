'use strict';
/* methodica-ar-science-materials-uses-01-07 - רכיב 7 מתוך 7 · שאלות הערכה (שאלת שיא ב) · שקופיות 46-51. CONFIGURATION ONLY.
   The unit's last component: next = null. */
window.PART_CONFIG = { start: 26, end: 28, next: null, prev: "../methodica-ar-science-materials-uses-01-06/" };

var COMPONENT_SLUG = 'methodica-ar-science-materials-uses-01-07';
var COMPONENT_ID = 7;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-science-materials-uses-01-07';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-science-materials-uses-01-07.json?v=2026122201ar';   // ?v= = the pages' (guide §9, 14.12.26)

/* ═══════════════════ the catalogue map (metadata/methodica-ar-science-materials-uses-01-07.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/CATALOGUE-MAP.md;
   _test/verify-metadata.js holds every entry against the catalogue. A component's opening screen
   belongs to its first item (the catalogue's informationToBot quotes it there). */

/* screen -> [item suffix, page within the item]; null = no catalogue item */
var SCREEN_TO_SUBCONTENT = {
  26: ['001', 1],     // transition: 4 sections, at least 3 right
  27: ['001', 2],     // Sami's screen protector - one scroll, 1047-1050
  28: ['001', 3]      // closing
};

/* engine question screen (QUESTIONS, incl. the embedded pseudo screens) -> [item, question key] */
var XAPI_QMAP = {
  1048: ['001', 'q2'],   // single
  1049: ['001', 'q3'],   // dropdown (Kata choice)
  1050: ['001', 'q4']    // single
};

/* statement questions: one Kata true-false PER ROW (yes / no pills = true / false) */
var XAPI_STMT_MAP = {
  1047: [['001', 'q1']]
};

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = { '001': 1 };

/* s26: "4 sections, at least 3 right". */
var PART_PASS = { need: 3, sets: [['001/q1'], ['001/q2'], ['001/q3'], ['001/q4']] };
