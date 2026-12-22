# Unit: methodica-ar-science-materials-uses-01 (Arabic twin)

Arabic twin of `methodica-science-materials-uses-01` (720 SCIENCE, יעד 15 "שיקולים בבחירת חומר" / «اعتبارات اختيار المادة»).
Same code, behaviour, screens (0-28) and seven components as Hebrew; every text a learner sees is Arabic. Seven folders
`methodica-ar-science-materials-uses-01-01…07` + shared `unit-js/`, `unit-css/`, `unit-assets/`.

## Twin status (20.12.2026)
- **Source:** the Arabic build of 15.12.2026 (vendor XLIFF, `translations/…_he-ar-filled.xlf`; narration ×1.15 retimed) was made
  from the **Hebrew head `3b20dbb`** (= the live Hebrew package 2026-11-30). No Hebrew commit was newer, so nothing was ported.
- **Twin layer** (branch `vadimr/feat/parity-with-he-2026-12`): metadata as Vadim delivered it 20.12 (`c903e9a`, copy in
  `../../metadata-supplied-2026-12-20/`); Arabic identity (`ac9acf4`); Kata patterns by Kata's rule (`b887726`,
  `docs-and-tools/METADATA-REVIEW.md`); later documentation rules + Arabic housekeeping (see below).
- Recipe: `2026/QA/2026-11-22_ar-parity/RECIPE.md` (lane G = ar character-materials-01 is the model twin).
- State, open points and the next steps: `../../STATUS.md`; known issues: `../../KNOWN-ISSUES.md`.

## Identity
| What | Value |
|---|---|
| `XAPI_ID_PREFIX` | `https://lomdot.education.gov.il/metodica/720/ar/science/materials-uses/01/` |
| `XAPI_UNIT_ID` / slug | `methodica-ar-science-materials-uses-01` (+ `-0N` per component) |
| storage keys | `methodica_ar_science_materials_uses_01_selectedCharacter`, `…_c0N_result`, `lomda_nav_edges::methodica-ar-science-materials-uses-01` |
| CDN | `gs://dgt-gcp-moe-metodica/720/ar/science/materials-uses/01/` = `$ContentBaseUrl` of the sender |
| library | unchanged: `…/720active/common/xapi-720-l.js` (resume ON) |
| Kata | the Arabic components are **drafts inside the Hebrew unit** `methodica-science-materials-uses-01` (parent-unit mode; a `methodica-ar-…` unit key is a 404) |

## Rules for this repo
- **Arabic text, Hebrew code.** Hebrew needed by code is written as `\u` escapes and only where it never renders: the report
  form's problem-type values (the form's answer sheet is shared by all of 720), the normalizer and the "note" regex, character
  ranges. `_test/verify-arabic.js` enforces it (static + every booted page, attributes included).
- **Kata:** `docs-and-tools/send-metadata.ps1` sends the 7 components + 13 items as DRAFTS into the Hebrew unit and never writes
  the unit; `-Publish` throws until MOE approves the Arabic version in writing (KATA-API.md). Never add Arab sectors
  (MOE adds them after approval). The unit's `ar` title is a separate title-only PATCH (full `{he, ar}` object), on Vadim's word.
  Read Kata with `retrieve-metadata.ps1 -UnitKey methodica-science-materials-uses-01 -OutDir <scratch>`. Key: read
  `2026/Tools/full-kata-link/kata-api-key.txt` into `$env:KATA_API_KEY`; never copy it here.
  Sector trap (20.12): this sender never writes the unit, but the Hebrew repo's sender does, with `targetSectors` from its
  `_unit.json` (no Arab sectors). Once MOE adds the Arab sectors, a Hebrew re-send would probably remove them: before any
  Hebrew send, sync its `_unit.json` from Kata and check the `-DryRun` body (Hebrew CLAUDE.md, PR #19; guide, docs PR #46).
- **Metadata:** Kata is the source of truth once sent; sync Kata → repo, never the other way, and every Kata write / CDN upload
  only on Vadim's word. Patterns: `python -I docs-and-tools/patterns-by-rule.py check|write`.
- **Cache-busting:** one `?v=` (now `2026122202ar`) on every code reference in all seven pages AND on `XAPI_METADATA_FILE`
  (guide §9, 14.12.26; write-guard checks it), bumped together with any code or metadata change. Media changed after the
  first deployment gets a new file name.
- **Porting a later Hebrew change:** `git -C <he repo> format-patch -1 <sha> --stdout -- . ':!metadata'` →
  `git apply -C1 --reject`, rejected hunks by hand keeping the Arabic text and the `methodica-ar-` names, bump `?v=`.
- **Live: package `../../deployments/2026-12-22`** (PR #4, MOE Monday 22.12): lathe picture on the 01-005 card, "ليسا" in 06, and an
  item that is its component's whole promised set (02, 06, 07) reports the component's result, level with Hebrew PR #20. One Kata
  item PATCH (01-005 `informationToBot`), CDN = package 90/90, live rounds 21/21. Components stay draft.
- Line endings LF (`.gitattributes`). `index_dev.html` and `translations/` stay in the repo, outside the package allowlist.
- Push with gh account `methodicel`; PRs target `main`.

## Inherited from Hebrew (unchanged)
Engine, platform layer (`unit-js/10…90`, load order), catalogue maps in each `script.js`, pass rules, resume (state v6, one
document per component), packaging tools (`build-package.ps1` / `verify-package.ps1` / `package-allowlist.ps1`),
test suites — see `docs-and-tools/REPORTING-RESUME.md`, `CATALOGUE-MAP.md`, `OPTIMIZATION-REPORT.md` (written for the Hebrew
unit; their paths name the Hebrew folders) and `_test/README.md`.

## Tests
`_test/README.md` (jsdom in `%LOCALAPPDATA%\lomda-test-tf`): verify-assets, write-guard, verify-metadata, verify-report,
resume-flow, mutations, verify-arabic.
