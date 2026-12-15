# Live verification — 2026-11-29

The deployed unit on Kata. All components are **drafts**; the launch links came from
`Tools/full-kata-link/New-KataLaunchLinks.ps1` (test learners `VADIM-QA-SMU01-*`). Tokens were never printed. The tool
is `_test/kata-probe.mjs` (temp-volume-01's copy of `Tools/kata-rounds/live-round.mjs`). The rounds come from
`../../kata-rounds/2026-11-29/make-rounds.js`, with the learner `_test/drive.js` (page handlers only).

## First pass (package 2026-11-29, `ff96c0a`): one bug

17 rounds. Every component result was right, and Kata accepted every statement. 8 rounds failed one check: on a scroll
screen that ends a component (02 s13, 03 s17, 05 s22) and on 03's stop screen (s15), the end button came back enabled
after the end click. A scroll event ran `cmSSGate`, which re-opened it. A second click sent nothing, because the ledger
held. Fixed in PR #8 (as character-materials-02 `8ac6b25`), packaged as 2026-11-29b and uploaded on the owner's word
(8 files: `unit-js/unit.js` and the seven pages; bucket MD5 90/90, CDN size 90/90). The 01-RIGHT failure of that pass
was the scripted learner (a skipped hub test was opened), fixed in `drive.js`.

## Second pass (package 2026-11-29b, `c7956c9`): 19/19 PASS

| Round | Learner (…-1129b) | `completed` | Checked besides |
|---|---|---|---|
| 01-RIGHT | HE01-RIGHT | true 1 | s0 video played / paused on item 001; s3 multi clicked in REVERSE order = Kata's pattern; reload on the hub with one test answered: lands on s5, state back, nothing re-sent |
| 01-WRONG | HE01-WRONG | true 0 | no promise: success true |
| 02-RIGHT | HE02-RIGHT | true 1 | 1020 multi in reverse order; reload in the scroll with 1022 open: state back, nothing re-sent |
| 02-K / -K1 | HE02-K / -K1 | true 0.75 / false 0.5 | the 3-of-4 line |
| 03-RIGHT | HE03-RIGHT | true 1 | the drag (sequencing) = Kata's pattern |
| 03-K1 / -STOP | HE03-K1 / -STOP | false 0.5 / false 0 | the stop at s15; 002 never shown; the stop button stays disabled after a reload |
| 04-RIGHT | HE04-RIGHT | true (no score) | the s20 text across a reload |
| 05-RIGHT / -K1 | HE05-RIGHT / -K1 | true 1 / false 0.5 | 60 % of 2 |
| 06-RIGHT / -K / -K1 | HE06-… | true 1 / true 0.75 / false 0.5 | 1040 multi in reverse order; the lines (matching) = Kata's pattern |
| 07-RIGHT / -K / -K1 | HE07-… | true 1 / true 0.75 / false 0.5 | yes / no statement = `false` |
| 01-SLOW4G | HE01-S4G | — | Slow 4G, cache off: reload on the hub. The cover held until the restore (dropped at 10.7 s, on s5), the screen looked the same, nothing re-sent |
| 02-SLOW4G | HE02-S4G | — | Slow 4G: reload with a first wrong try on 1019. The look and the Retry gate were back and nothing was re-sent. The probe noted "cover dropped 749 ms on screen ?", most likely read before the cover's markup arrived over the slow line; the restore itself was checked |

Every round ends with the end checks: the end button is disabled, and after a reload the button is still disabled and
nothing is sent again.

## MOE runbook

- **§3 (`Tools/kata-rounds/check-responses.py --coverage`, results-b):** 43 of 43 correct answers equal Kata's
  `correctXapiResponsesPattern` character for character. 0 unknown ids. Every round sent `completed` exactly once.
  "Not answered": 03-002 q1 / q2 in the stop rounds only, which is expected (behind the gate). 03-RIGHT answers them.
- **`Check-Unit720.ps1`** (20261129-213000, before; 20261129-220329, after): 0 critical, 0 high, 0 medium.
  - One low finding: two components named "שאלת שיא" (the alternative peak questions, the family convention).
  - Three "check" items: multi-select click order (01 q1, 02 q2, 06 q1), confirmed by the reverse-order rounds above.
- **`diff-runs.py`:** Kata identical before and after the rounds.

Not testable with a test launch link: Kata's routing after a fail (`recommendedAfterFail` 03 → 02).

Evidence (outside the repo): `../../kata-rounds/2026-11-29/` (`rounds/`, `results/` = first pass, `results-b/`,
`check/`, `check-b/`), `../../kata-rounds/2026-11-29-slow4g/`.
