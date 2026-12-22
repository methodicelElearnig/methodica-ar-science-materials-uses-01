'use strict';
/* methodica-ar-science-materials-uses-01-04 - רכיב 4 מתוך 7 · פעילות בכיתה · שקופיות 31-33. CONFIGURATION ONLY (shared ../unit-js/).
 */
window.PART_CONFIG = { start: 18, end: 20, next: "../methodica-ar-science-materials-uses-01-05/", prev: "../methodica-ar-science-materials-uses-01-03/" };

var COMPONENT_SLUG = 'methodica-ar-science-materials-uses-01-04';
var COMPONENT_ID = 4;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-science-materials-uses-01-04';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-science-materials-uses-01-04.json?v=2026122202ar';   // ?v= = the pages' (guide §9, 14.12.26)

/* ═══════════════════ the catalogue map (metadata/methodica-ar-science-materials-uses-01-04.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/CATALOGUE-MAP.md;
   _test/verify-metadata.js holds every entry against the catalogue. A component's opening screen
   belongs to its first item (the catalogue's informationToBot quotes it there). */

/* screen -> [item suffix, page within the item]; null = no catalogue item */
var SCREEN_TO_SUBCONTENT = {
  18: ['001', 1],     // transition
  19: ['001', 2],     // the task (off the computer)
  20: ['001', 3]      // free text, not graded, not reported (no Kata question)
};

/* engine question screen (QUESTIONS, incl. the embedded pseudo screens) -> [item, question key] */
var XAPI_QMAP = { };

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = {  };

/* No question: success true, no score. */
var PART_PASS = null;
