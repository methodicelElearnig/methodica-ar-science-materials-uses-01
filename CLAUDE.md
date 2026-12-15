# Unit: methodica-science-materials-uses-01

720 SCIENCE unit, יעד 15 "שיקולים בבחירת חומר". Hebrew RTL, client `-main` shape: seven component folders
`methodica-science-materials-uses-01-01…07` + shared `unit-js/`, `unit-css/`, `unit-assets/`. Screens are numbered globally
(0-28); each component's `script.js` `PART_CONFIG` bounds its range. Everything stays in this one folder; renders go to
scratch only.

## Facts
- **Source material is not in the repo any more.** `spec/` (deck.pptx, deck.pdf), `docs/` (forensics, open questions) and
  `KICKOFF.md` were deleted in `a91d718`; recover them from history when needed (`git show a91d718^:spec/deck.pptx > …`).
  Deck: 51 slides, hidden 2/17/23/30; `deck.pdf` page = slide minus hidden before it. Cards in
  `docs/forensics/slides-*.md`, popup breaks in `docs/forensics/popup-lines-all.md`, screen map in `KICKOFF.md`.
- **Engine:** materials-climate-01's shared layer (engine.js + quiz-engine.js with the 10.11 engine fixes, styles.css stripped
  of screen-scoped rules). Taken from their sources of truth instead of climate-01: THE bubble (Figma 3139:28942, template
  _engine-proportion-03) + climate-02's mouth beak, glove-hand gestures, hint card 196:3300, flag 32/32, FlipCards template,
  air-uses-01 scratch cards. `unit.js` prefix `mu`. Standing blocks are at the END of `unit-css/styles.css`.
- **Companion:** ONE monster from ~/Documents/monsters (colour pending). Comp 01 has none.

## Conventions
- Line endings are LF (`.gitattributes`); `.gitignore` keeps keys, logs, `metadata-from/` and `states/` out.
- **Cache-busting:** one `?v=` on every code reference (css, js) in all seven pages, bumped together in the same commit as
  any code change (now `2026112918`). Changed media gets a NEW FILE NAME once deployed.
- **Boot media:** images off the landing screen are `loading="lazy"`, hidden clips carry `data-src` (`goTo` sets `src`),
  narration is `preload="none"` off the landing screen. Guard: `node _test/verify-assets.js`. Details:
  `docs-and-tools/OPTIMIZATION-REPORT.md`.
- **Platform layer** (`unit-js/10…90`, `70-platform.js` = this unit's glue; load order in every page: 10-identity, 20-xapi,
  40-resume, 50-loader, script.js, motion, quiz-engine, questions, unit, report-modal, engine, 70-platform, 90-boot).
  Each component's `script.js` holds its catalogue map (`SCREEN_TO_SUBCONTENT`, `XAPI_QMAP`, `XAPI_STMT_MAP`,
  `XAPI_CHOICE_IDS` (01), `XAPI_LN_*` (06), `XAPI_EVAL_ITEMS`, `PART_PASS` / `XAPI_PART_PASS` / `XAPI_STOP` (03)).
  Map: `docs-and-tools/CATALOGUE-MAP.md`; phases and decisions: `docs-and-tools/REPORTING-RESUME.md`. Followed
  `2026/Documentation/reporting-and-resume/`, with methodica-science-temp-volume-01 / character-materials-02 as reference.
- **Kata:** **published** 29.11.2026 on the owner's word (7 components; one-way: component and item ids are frozen,
  a metadata change now goes through Kata). `docs-and-tools/send-metadata.ps1` (`-Preflight`, `-Status`,
  `-Publish`) / `retrieve-metadata.ps1 -FailOnDrift`; the key from `2026/Tools/full-kata-link/kata-api-key.txt` via
  `$env:KATA_API_KEY`, never printed. Every Kata write and every CDN upload only on the owner's word.
- **Resume:** ON (`RESUME_ENABLED = true`, library `-l`). Any new stateful screen needs its state in
  `capturePartPayload` / `applyResumeVars`, a painter in `restoreScreenUI` and a `resume-flow.js` scenario.
- **CDN:** `gs://dgt-gcp-moe-metodica/720/science/materials-uses/01/` = Kata's `hostedContentRef` base. Package with
  `docs-and-tools/build-package.ps1` / `verify-package.ps1` (`package-allowlist.ps1` is the one definition of what ships).
  Live: package `../../deployments/2026-11-30` (90 files, `DEPLOY.md`; = 2026-11-29b + the 03 s14 text, uploaded 30.11 on the
  owner's word). Before the first upload the folder
  held a foreign 14.09 build (344 objects), removed on the owner's word. Check bytes on `https://lomdot.education.gov.il/metodica/720/...`.
- **Live verification 29.11.2026:** 19/19 rounds, responses 43/43 = Kata, Slow 4G resume on 01 + 02, Check-Unit720 0 critical /
  high / medium (`docs-and-tools/LIVE-VERIFICATION-2026-11-29.md`; rounds in `../../kata-rounds/`, made by its `make-rounds.js`
  with `_test/kata-probe.mjs`; a NEW `# student` id per round, or the round resumes the old attempt).
- **Documentation:** a row in `KNOWN-ISSUE-drain-overwrites-payload.md` §5 and an "Added 29.11.2026" paragraph in
  `BOOT-AND-RESUME-HARDENING-2026-11-03.md` §9 (with the end-button-after-scroll warning), vadimro/720-documentation PR #17. The
  default gh account `methodicel` cannot see that repo: push with the vadimro token (`gh auth token -u vadimro`).
- **State (29.11.2026): live, published, plan complete.** 30.11 (MOE QA, Nimrod): s14 now says "שאלה אחת, 2 סעיפים" (was 3;
  `verify-metadata` ties a transition's "N סעיפים" to the item's question blocks). Kata's 03-001
  `informationToBot` updated to match (30.11, on the owner's word; only that field changed). Open, owner's decision only: s10's
  cards come back face up after a reload (the gate is restored).
- **Tests:** `_test/README.md` (jsdom in `%LOCALAPPDATA%\lomda-test-tf`).

## Toolchain
Gates take the COMPONENT folder (maven-skills): deck_coverage -> verify_build -> check_structure -> check_feedback ->
check_persistence -> check_wide (needs `python3 -m http.server`), + a clip scan. Headless only (scratch Playwright venv).
