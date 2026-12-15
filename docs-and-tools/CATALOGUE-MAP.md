# Catalogue map — methodica-science-materials-uses-01

Screens → Kata items → questions, as each component's `script.js` declares them: `SCREEN_TO_SUBCONTENT`, `XAPI_QMAP`,
`XAPI_STMT_MAP`, `XAPI_LN_QKEY`, `XAPI_CHOICE_IDS`. `_test/verify-metadata.js` holds every line against `metadata/` and
Kata's patterns (`_test/kata-patterns.json`).

Kata: registered as drafts on 2026-11-29 (1 unit, 7 components, 13 items, 24 questions); **published 2026-11-29** on the owner's word, after the live rounds (all seven read back `published`, retrieve 0 drift). One-way: the component and item ids are frozen. Components 06 and 07 both
have `order: 6`: they are the two alternative peak questions, as in every sibling.

A component's opening screen belongs to its first item; the catalogue's `informationToBot` quotes it there.

| Comp | Screens | Item | Questions (screen → key, Kata type) |
|---|---|---|---|
| 01 | 0, 1 | 001 Meet Yarden (video, watch gate) | 1 → q1 choice (one attempt) |
| 01 | 2, 3 | 002 engineering properties | 3 → q1 choice, multi (one attempt) |
| 01 | 4 | 003 three tests (scratch cards) | — |
| 01 | 5-8 | 004 Yarden's tests (hub s5 → popups s6-s8, any order) | 6 → q1, 7 → q2, 8 → q3 choice (chart hotspots, `XAPI_CHOICE_IDS`) |
| 01 | 9, 10 | 005 processing (video, watch gate; flip cards) | — |
| 01 | 11 | 006 Yarden's knee pads (closing) | — |
| 02 | 12, 13 | 001 the first-aid cabinet (one scroll) | 1019 → q1 choice, 1020 → q2 choice (multi), 1021 row 1 → q3 / row 2 → q4 true-false, 1022 → q5 choice (dropdown) |
| 03 | 14, 15 | 001 fire-proof knee pads | 1025 → q1, 1026 → q2 choice |
| 03 | 16, 17 | 002 Ella's knitted dolls | 1028 → q1 choice, 1029 → q2 sequencing (drag into numbered slots) |
| 04 | 18-20 | 001 materials around us (off the computer) | — (s20's free text is not graded and not reported) |
| 05 | 21, 22 | 001 Pete Snell's helmet | 1036 → q1 choice, 1037 → q2 true-false |
| 06 | 23-25 | 001 the playground surface | 1040 → q1 choice (multi), the lines (`muLn`, s24) → q2 matching, 1042 → q3 choice, 1043 → q4 choice (dropdown) |
| 07 | 26-28 | 001 Sami's screen protector | 1047 → q1 true-false (yes / no pills), 1048 → q2, 1049 → q3 (dropdown), 1050 → q4 choice |

1019 and up are pseudo screens: engine questions **embedded** in a scroll screen (`embedIn`), reported by their own
number.

## How each answer is sent (`unit-js/70-platform.js`)

| On the page | Kata type | `result.response` built from |
|---|---|---|
| single / multi options, chart hotspots | choice | the option's index in the catalogue's `answers` (the option order is the catalogue's) |
| a one-blank dropdown | choice | the value's index in its pool (= `answers`) |
| a statement row | true-false | the pill: `true` / `false`, and yes / no = true / false; one Kata question per row |
| the drag slots | sequencing | the token index in each slot, in slot order |
| 06's lines | matching | property `data-i` = `answers.source[i]`; test = its index in `XAPI_LN_TARGETS` (= `answers.target`) |

## Component results (from what the screens promise)

| Comp | Promise | Result |
|---|---|---|
| 01 | none (instruction) | success true, scaled = right / 5 |
| 02 | s12: "4 sections, at least 3 right" | `PART_PASS` 3 of 4; section ג = q3 + q4 |
| 03 | s14: "answer every section right to go on" | `PART_PASS` both of 001; below that, `XAPI_STOP` at s15 ends the component there (Kata `recommendedAfterFail` → 02) |
| 04 | none, no question | success true, no score |
| 05 | none | `XAPI_PART_PASS` 60 % (MOE default) |
| 06, 07 | s23 / s26: "at least 3 of 4" | `PART_PASS` 3 of 4 |

Notes for the owner:
- ~~**s14 wording:** s14 said "3 סעיפים", but s15 and the catalogue have two.~~ Fixed 30.11.2026 (MOE QA, Nimrod): "שאלה אחת, 2 סעיפים". Kata's 03-001 `informationToBot` updated to "2 סעיפים" the same day (on the owner's word; send-metadata, only that field changed, still published, 0 drift).
- **Wording differences** (Kata gets the catalogue string by index, so no effect on reporting):
  - s7's hotspot label is "הקו של הבד האלסטי"; the catalogue says "בד אלסטי".
  - The statement rows' text differs from the catalogue's question text.
