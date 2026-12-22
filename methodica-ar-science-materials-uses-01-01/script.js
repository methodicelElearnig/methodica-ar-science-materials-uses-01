'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-science-materials-uses-01-01 - רכיב 1 מתוך 7 · ללמוד משהו חדש · שקופיות 3-16

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   The split follows the deck's own "רכיב N" marker slides (2, 17, 23, 30, 34, 38, 45).
   ═══════════════════════════════════════════════════════════════════ */
/* next/prev are folder paths; engine.js appends index.html. start/end = KICKOFF.md screen map.
    */
window.PART_CONFIG = { start: 0, end: 11, next: "../methodica-ar-science-materials-uses-01-02/", prev: null };

var COMPONENT_SLUG = 'methodica-ar-science-materials-uses-01-01';
var COMPONENT_ID = 1;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-science-materials-uses-01-01';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-science-materials-uses-01-01.json?v=2026122202ar';   // ?v= = the pages' (guide §9, 14.12.26)

/* ═══════════════════ the catalogue map (metadata/methodica-ar-science-materials-uses-01-01.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/CATALOGUE-MAP.md;
   _test/verify-metadata.js holds every entry against the catalogue. A component's opening screen
   belongs to its first item (the catalogue's informationToBot quotes it there). */

/* screen -> [item suffix, page within the item]; null = no catalogue item */
var SCREEN_TO_SUBCONTENT = {
  0: ['001', 1],      // the video (watch gate)
  1: ['001', 2],      // q1 (one attempt)
  2: ['002', 1],      // engineering properties - narrated reading
  3: ['002', 2],      // q1 multi (one attempt, hint always)
  4: ['003', 1],      // three tests - scratch cards (no question)
  5: ['004', 1],      // the tests hub (s6-s8 open from it, any order)
  6: ['004', 2],      // q1 strength - bar chart hotspots
  7: ['004', 3],      // q2 elasticity - line chart hotspots
  8: ['004', 4],      // q3 density - table hotspots
  9: ['005', 1],      // processing - Yarden's second video (watch gate)
  10: ['005', 2],     // four flip cards
  11: ['006', 1]      // Yarden's knee pads (closing)
};

/* engine question screen (QUESTIONS, incl. the embedded pseudo screens) -> [item, question key] */
var XAPI_QMAP = {
  1: ['001', 'q1'],
  3: ['002', 'q1'],
  6: ['004', 'q1'],
  7: ['004', 'q2'],
  8: ['004', 'q3']
};

/* hotspot questions (options drawn in the chart): option ids in the catalogue's answers order */
var XAPI_CHOICE_IDS = {
  6: ['hdpe', 'pp', 'pc'],               // HDPE, PP, PC
  7: ['rubber', 'silicone', 'fabric'],   // rubber, silicone, elastic fabric
  8: ['hdpe', 'pp', 'pc']
};

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = { '001': 1, '002': 1, '004': 1 };

/* No promise on any screen (an instruction component): success true, the score = right / 5. */
var PART_PASS = null;
