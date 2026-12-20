# `_test/` — regression oracle (methodica-ar-science-materials-uses-01)

**Not deployed.** The package allowlist leaves the whole folder out, including the stub library
(`xapi-720-l.js` shares its basename with the CDN library by design: the loader's gate reads the name).

| File | What it does |
|---|---|
| `verify-assets.js` | Static. Every reference resolves case-exact, one `?v=`, no byte-identical media, no unreferenced asset, lazy images, no hidden clip with an inline `src`, landing media ≤ 1 MB per component. |
| `verify-metadata.js` | jsdom. The catalogue contract and the code's map onto it: ids, screens ↔ items, every question mapped once (engine, statement rows, the lines), option / pool / token / line orders = the catalogue's, keys = `correctAnswers`, the code's right answer = Kata's pattern. Wording differences are printed as NOTES. |
| `verify-report.js` | jsdom. Every component walked right / retry / wrong by the scripted learner: each `answered.last` response = Kata's pattern character for character, items opened and closed once in order, the component result from each promise, the 03 stop; the pass lines (02, 05, 06, 07), hints once, Back and the 01 hub, the two opted-in videos, no identifier in two files. |
| `mutations.js` | Negative tests: each mutation of the real source must make its suite fail. Restores every file. |
| `css-snapshot.js` | A tool: computed style of every element in every state, in Chrome, for a before / after diff (drives the embedded questions too). |
| `harness.js` | Shared jsdom boot through the REAL loader (temp-volume-01's; + a no-op canvas for the s4 scratch cards). |
| `drive.js` | The scripted learner (page handlers only: videos end, scratch, hub, flip cards, embedded questions, the lines, the s20 box). |
| `kata-patterns.json` | The Arabic `correctXapiResponsesPattern` of the 24 questions, built 20.12.2026 by Kata's rule (`docs-and-tools/patterns-by-rule.py`; the rule rebuilt the Hebrew Kata 24/24). After the Kata send: refresh from Kata (`retrieve-metadata.ps1 -UnitKey methodica-science-materials-uses-01 -KeepRaw`). |
| `verify-arabic.js` | The twin: no Hebrew outside comments in shipped code, `\u` escapes only where they never render, `lang="ar"`, the Arabic ids / keys / metadata, the Arabic media are not the Hebrew bytes, and every booted page (all screens, attributes) free of Hebrew. |
| `kata-rounds/` | The live Kata round scripts of 20.12.2026: `make-rounds.js` → `rounds/` (17) and `rounds-slow4g/` (2), learners `VADIM-QA-SMU01-AR…-1220`, the learner = `drive.js`. Played with `kata-probe.mjs` against the live drafts: 17/17 + 2/2 PASS, 46/46 correct answers = Kata (results in `../../kata-rounds/2026-12-20/`). A re-run needs NEW learner ids (change `DAY`). |
| `xapi-720-l.js`, `xapi-720-k.js` | Local stand-ins for the CDN library (sessionStorage). Browser: `?xapiLib=../_test/xapi-720-l.js` on localhost. |

## Running

jsdom 29, css-tree and puppeteer-core live OUTSIDE the OneDrive folder, in `%LOCALAPPDATA%\lomda-test-tf`
(elsewhere: `npm install jsdom@29 css-tree puppeteer-core` in an empty folder outside OneDrive).

```powershell
$env:NODE_PATH="$env:LOCALAPPDATA\lomda-test-tf\node_modules"
```

```powershell
node _test/verify-assets.js
```

```powershell
node _test/verify-metadata.js
```

```powershell
node _test/verify-report.js
```

```powershell
node _test/mutations.js
```

```powershell
node _test/verify-arabic.js
```

A `TypeError ... activeElement` printed after a suite finishes is jsdom calling motion.js's observer on a
window the suite already closed; it is not a failure.
