'use strict';
/* methodica-ar-science-materials-uses-01-06 - רכיב 6 מתוך 7 · שאלת השיא · שקופיות 39-44. CONFIGURATION ONLY (shared ../unit-js/).
 */
window.PART_CONFIG = { start: 23, end: 25, next: "../methodica-ar-science-materials-uses-01-07/", prev: "../methodica-ar-science-materials-uses-01-05/" };

var COMPONENT_SLUG = 'methodica-ar-science-materials-uses-01-06';
var COMPONENT_ID = 6;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-science-materials-uses-01-06';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-science-materials-uses-01-06.json?v=2026122201ar';   // ?v= = the pages' (guide §9, 14.12.26)

/* ═══════════════════ the catalogue map (metadata/methodica-ar-science-materials-uses-01-06.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/CATALOGUE-MAP.md;
   _test/verify-metadata.js holds every entry against the catalogue. A component's opening screen
   belongs to its first item (the catalogue's informationToBot quotes it there). */

/* screen -> [item suffix, page within the item]; null = no catalogue item */
var SCREEN_TO_SUBCONTENT = {
  23: ['001', 1],     // transition: 4 sections, at least 3 right
  24: ['001', 2],     // the playground surface - one scroll: 1040, the lines (L41), 1042, 1043
  25: ['001', 3]      // closing
};

/* engine question screen (QUESTIONS, incl. the embedded pseudo screens) -> [item, question key] */
var XAPI_QMAP = {
  1040: ['001', 'q1'],   // multi
  1042: ['001', 'q3'],   // single
  1043: ['001', 'q4']    // dropdown (Kata choice)
};

/* q2: the line matching (unit.js muLn, reported from muLnCheck) - Kata matching. Sources are the
   properties in data-i order; XAPI_LN_TARGETS = the tests (data-t) in the catalogue's target order. */
var XAPI_LN_QKEY = ['001', 'q2'];
var XAPI_LN_TARGETS = ['wear', 'energy', 'water'];

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = { '001': 1 };

/* s23: "4 sections, at least 3 right". */
var PART_PASS = { need: 3, sets: [['001/q1'], ['001/q2'], ['001/q3'], ['001/q4']] };
