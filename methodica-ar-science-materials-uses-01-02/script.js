'use strict';
/* methodica-ar-science-materials-uses-01-02 - רכיב 2 מתוך 7 · זמן תרגול · שקופיות 18-22. CONFIGURATION ONLY (shared ../unit-js/).
 */
window.PART_CONFIG = { start: 12, end: 13, next: "../methodica-ar-science-materials-uses-01-03/", prev: "../methodica-ar-science-materials-uses-01-01/" };

var COMPONENT_SLUG = 'methodica-ar-science-materials-uses-01-02';
var COMPONENT_ID = 2;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-science-materials-uses-01-02';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-science-materials-uses-01-02.json?v=2026122201ar';   // ?v= = the pages' (guide §9, 14.12.26)

/* ═══════════════════ the catalogue map (metadata/methodica-ar-science-materials-uses-01-02.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/CATALOGUE-MAP.md;
   _test/verify-metadata.js holds every entry against the catalogue. A component's opening screen
   belongs to its first item (the catalogue's informationToBot quotes it there). */

/* screen -> [item suffix, page within the item]; null = no catalogue item */
var SCREEN_TO_SUBCONTENT = {
  12: ['001', 1],     // transition: 4 sections, at least 3 right
  13: ['001', 2]      // the first-aid cabinet - one scroll, sections 1019-1022
};

/* engine question screen (QUESTIONS, incl. the embedded pseudo screens) -> [item, question key] */
var XAPI_QMAP = {
  1019: ['001', 'q1'],   // single
  1020: ['001', 'q2'],   // multi
  1022: ['001', 'q5']    // dropdown (Kata choice)
};

/* statement questions: one Kata true-false PER ROW */
var XAPI_STMT_MAP = {
  1021: [['001', 'q3'], ['001', 'q4']]   // two rows
};

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = { '001': 1 };

/* s12: "4 sections, at least 3 right" - a section is one set (the statement section = q3 + q4). */
var PART_PASS = { need: 3, sets: [['001/q1'], ['001/q2'], ['001/q3', '001/q4'], ['001/q5']] };
