# Reporting and resume — methodica-science-materials-uses-01

Following `Documentation/reporting-and-resume/ADDING-REPORTING-AND-RESUME.md` and
`BOOT-AND-RESUME-HARDENING-2026-11-03.md` (Documentation `a31b5d9` = remote main, 2026-11-29), in the guide's order:
hygiene → optimization → catalogue → reporting (resume off) → issue report → resume → packaging → live.

| Phase | State |
|---|---|
| Hygiene (LF, `.gitignore`) | done 2026-11-29, PR #1 |
| Metadata as delivered | done 2026-11-29, PR #2 |
| Optimization (13.16 → 8.84 MB) | done 2026-11-29, PR #3, `OPTIMIZATION-REPORT.md` |
| Kata tools, drafts (1 unit, 7 components, 13 items, 24 questions; 0 drift) | done 2026-11-29, PR #4, `CATALOGUE-MAP.md` |
| xAPI reporting, resume OFF (`RESUME_ENABLED = false`, library `-i`) + issue report | done 2026-11-29, PR #5 |
| Resume ON (`RESUME_ENABLED = true`, library `-l`, preloads, painters) | done 2026-11-29, PR #6 |
| Packaging (90 files, 9.10 MB), CDN upload `720/science/materials-uses/01/` | done 2026-11-29 on the owner's word: a foreign 14.09 build (344 objects) removed first; bucket MD5 90/90, CDN size 90/90, each component loaded clean - `deployments/2026-11-29/DEPLOY.md` |
| Live rounds (19/19), responses 43/43 = Kata, Slow 4G resume, MOE checker 0 critical / high / medium | done 2026-11-29: one bug found and fixed (the end button after a scroll, PR #8, package 2026-11-29b) - `LIVE-VERIFICATION-2026-11-29.md` |
| Publish in Kata | done 2026-11-29 on the owner's word: 7/7 `published`, retrieve 0 drift, Check-Unit720 before / after: only `status` changed, findings identical |

## Where each piece came from

| Piece | Source |
|---|---|
| `10-identity` / `20-xapi` / `40-resume` / `50-loader` / `90-boot` | methodica-science-character-materials-02 (seven components, live since 16.11; the same files temp-volume-01 runs), this unit's ids and keys |
| Engine hooks (`engine.js`, `quiz-engine.js`) | temp-volume-01 `759e1ac`, re-applied by hand; this unit's QA fixes kept (`navArrow`, the `quizSetCheck` Retry gate, the dropdown drawer) |
| `report-modal.js` | temp-volume-01's (identity from `METADATA`, item / page fields, delegated flag clicks) |
| `70-platform.js` | written for this unit on character-materials-02's (embedded questions, drag) and temp-volume-01's (Retry gate) |
| Tests | `harness.js` and the stubs: temp-volume-01's; `drive.js`, `verify-report.js`, `verify-metadata.js`, the mutation list: written for this unit |

Nothing in any sibling project was changed.

## Decisions

- **Statements:** a statement question is one Kata true-false per row (`XAPI_STMT_MAP`). 02's 1021 has two rows, which
  are q3 and q4. 07's yes / no pills are true / false.
- **Dropdowns:** the three single-blank dropdowns (1022, 1043, 1049) are Kata `choice`. They report the index in the pool,
  which is the catalogue's `answers`.
- **Hotspots:** the hotspot questions (01 s6-s8) name their option ids in `XAPI_CHOICE_IDS`, in the catalogue's order.
- **The lines:** 06's line matching (`unit.js` `muLn`) reports through `onLineAnswered` from `muLnCheck`, before
  marking. It has one attempt (client QA 29.11).
- **Videos:** the two Yarden videos (01 s0 and s9, played with sound) opt into `played` / `paused`
  (`data-xapi-report`, the item as object). The looping companion clips never do.
- **04's free text** (s20) is not graded and not in Kata, so nothing is reported.
- **Component results and the 03 stop:** see `CATALOGUE-MAP.md`, derived from the promises on the screens.
- **Dev reach:** `?screen=N`, the raw arrow walk and the hop to the next component work only under `?dev=1` without
  `?registration` (`DEV_NAV`).

## Resume (2026-11-29)

One state document per component (`40-resume.js` v6, character-materials-02's), addressed by `?registration`. The
library is `xapi-720-l.js`, preloaded with the wrapper on every page, with a preconnect to Kata, so the leave save goes
through `saveState720OnLeave`. The payload (`70-platform.js` `capturePartPayload`):

| Key | What | Painter |
|---|---|---|
| `currentScreen`, `qResults` | where the learner is; the per-question verdicts | the loader lands; `partResult` reads the verdicts |
| `q[screen]` | every engine question, embedded ones included, submitted and pending: `attempts done wasCorrect hintUsed selected selectedSet lastWrongSig tgl drops` | `paintQuestion` for single / multi / hotspot / dropdown (+ `quizDdSync`, this unit's drawer) / statement / dnd. It covers the first-wrong look (read back from `lastWrongSig`), the ✓ kept on an edited retry, and the finished look with the answer toggle on the side the learner left it. The scroll's reveal, gate and stepper strip are then recomputed |
| `mu.vid` | 01 s0 / s9: the video watched to its end | `muVidEnter` (the gate) |
| `mu.sc` | 01 s4: the revealed scratch cards | `paintScratch`; `muScratchEnter` sets the gate |
| `mu.hub` | 01 s5: the tests opened (the tap hint only; the ✓ and the gate follow the answers) | `muHubEnter` |
| `mu.flip` | 01 s10: the cards turned | `mcFlipEnter` (the gate; the cards come back face up) |
| `mu.ln` | 06 s24: the joins, attempts, the verdict, the toggle side | `paintLines` |
| `mu.open` | 04 s20: the free text | `muOpenGate` |

Gates earned and verdicts committed on the hand-built screens flush at once (`onUnitState(true)` from `muVidDone`,
`muScratchReveal`, `mcFlip`, `muLnCheck`). Not saved, by design: the narration (it never gates), the companion clips,
and the click and scroll hints.

## Tests (2026-11-29, resume on)

| Suite | Result |
|---|---|
| `verify-assets.js` | 463/463 (an SVG icon stays eager, as write-guard asks) |
| `verify-metadata.js` | 365/0 |
| `verify-report.js` | 909/0 |
| `resume-flow.js` | 214/0 (42 scenarios across all seven components) |
| `write-guard.js` | 97/0 |
| `mutations.js` | 29 mutations (17 reporting, 12 resume), all caught |

Chrome with the local stub: on 02, answer, reload, and it lands on s13 with 1019 finished, 1020 on its retry (the Retry
gate holds) and nothing re-reported.

## Tests (2026-11-29, reporting phase, jsdom 29 in `%LOCALAPPDATA%\lomda-test-tf`)

| Suite | Result |
|---|---|
| `verify-assets.js` | 463/463 |
| `verify-metadata.js` | 365/0 (3 wording notes) |
| `verify-report.js` | 892/0 |
| `mutations.js` | 17 mutations, all caught |

Chrome with the local stub (all seven components): the boot goes through the real loader, `METADATA.id === XAPI_COMP_ID`,
the cover lifts, and there are no console errors. 02 answered right sends five `answered.last` whose responses equal
Kata's patterns. The issue form names the unit, the component, the item and the page.

## Running locally

Run `python -m http.server 8811` in the folder above the unit (a subpath), then open
`/methodica-science-materials-uses-01/methodica-science-materials-uses-01-02/index.html?slxapi=1&registration=X&xapiLib=../_test/xapi-720-l.js`.
`__stmts()` in the console lists what was sent. Use `?dev=1` (without `registration`) for a walkthrough across components.
