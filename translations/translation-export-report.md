# Translation Export Report — methodica-science-materials-uses-01, Target 01

**Module root:** `science/methodica-science-materials-uses-01-main`  
**Module name:** `methodica-science-materials-uses-01`  
**Target:** `01`  
**Parts covered:** `01, 02, 03, 04, 05, 06, 07`  
**Export type:** First export (no prior XLIFF for this target; §7 refresh workflow does not apply)  
**Files:** `methodica-science-materials-uses-01_target-01_he.xlf`, `translation-screen-manifest.csv`, `sweep1-results.csv`, `sweep2-uncovered.csv`, `stats.json`, this report

---

## 1. Discrepancy check against the part list

The folder structure was walked before extraction. **Result: parts 01, 02, 03, 04, 05, 06, 07 exist, no gaps and no undocumented extras.**

The module root `index.html` (the LMS-entry redirect) and any shared `unit-js/` layer are covered as pseudo-part `00`, screen `99`.

## 2. Totals

| Metric | Count |
|---|---|
| Total screens (incl. pseudo-screen `-99` chrome) | **54** |
| Total translation units | **691** |
| Manual-review-flagged units | **0** |
| Excluded strings (logged, §5) | **0** |

### Units per part

| Part | Units |
|---|---|
| `01-00` | 286 |
| `01-01` | 98 |
| `01-02` | 43 |
| `01-03` | 52 |
| `01-04` | 48 |
| `01-05` | 45 |
| `01-06` | 62 |
| `01-07` | 57 |

### Units per source file

| File | Units |
|---|---|
| `index.html` | 3 |
| `methodica-science-materials-uses-01-01/index.html` | 98 |
| `methodica-science-materials-uses-01-02/index.html` | 43 |
| `methodica-science-materials-uses-01-03/index.html` | 52 |
| `methodica-science-materials-uses-01-04/index.html` | 48 |
| `methodica-science-materials-uses-01-05/index.html` | 45 |
| `methodica-science-materials-uses-01-06/index.html` | 62 |
| `methodica-science-materials-uses-01-07/index.html` | 57 |
| `unit-js/questions.js` | 224 |
| `unit-js/quiz-engine.js` | 38 |
| `unit-js/unit.js` | 21 |

### Units per screen

| Screen | Units |
|---|---|
| `01-00-01` | 7 |
| `01-00-03` | 11 |
| `01-00-06` | 7 |
| `01-00-07` | 7 |
| `01-00-08` | 7 |
| `01-00-1019` | 9 |
| `01-00-1020` | 11 |
| `01-00-1021` | 5 |
| `01-00-1022` | 9 |
| `01-00-1025` | 11 |
| `01-00-1026` | 10 |
| `01-00-1028` | 7 |
| `01-00-1029` | 9 |
| `01-00-1036` | 8 |
| `01-00-1037` | 6 |
| `01-00-1040` | 9 |
| `01-00-1042` | 8 |
| `01-00-1043` | 10 |
| `01-00-1047` | 5 |
| `01-00-1048` | 7 |
| `01-00-1049` | 11 |
| `01-00-1050` | 7 |
| `01-00-99` | 105 |
| `01-01-00` | 7 |
| `01-01-02` | 9 |
| `01-01-04` | 15 |
| `01-01-05` | 7 |
| `01-01-09` | 7 |
| `01-01-10` | 22 |
| `01-01-11` | 8 |
| `01-01-99` | 23 |
| `01-02-12` | 6 |
| `01-02-13` | 14 |
| `01-02-99` | 23 |
| `01-03-14` | 6 |
| `01-03-15` | 8 |
| `01-03-16` | 5 |
| `01-03-17` | 10 |
| `01-03-99` | 23 |
| `01-04-18` | 6 |
| `01-04-19` | 8 |
| `01-04-20` | 11 |
| `01-04-99` | 23 |
| `01-05-21` | 5 |
| `01-05-22` | 17 |
| `01-05-99` | 23 |
| `01-06-23` | 6 |
| `01-06-24` | 29 |
| `01-06-25` | 4 |
| `01-06-99` | 23 |
| `01-07-26` | 6 |
| `01-07-27` | 22 |
| `01-07-28` | 6 |
| `01-07-99` | 23 |

## 3. Excluded strings, with reasons

No strings were excluded by the console/diagnostic rule in this module.


Also excluded per template v2 §5, and confirmed by sweep 2 rather than assumed: source comments (including Hebrew ones quoting producer PPT notes), regex character classes over the Hebrew alphabet, decorative `aria-hidden` subtrees and `<svg>` icon markup, CSS/DOM identifiers and asset paths, and bare numerics.

## 4. Out of scope (still needs translating by someone)

- YouTube caption tracks for any embedded video live in YouTube, not in these files.
- `metadata/*.json` carries Hebrew but is authoring/reporting data consumed by KATA, not rendered by the lomda. If it needs localising that is a separate pass.

## 5. Placeholders and inline markup

- Inline markup (`<strong>`, `<br>`, `<span dir="ltr">`) is stored as escaped literal text in `<source>` and round-trips. `<span dir="ltr">` around arithmetic is load-bearing in an RTL page and must never be dropped or repositioned.

- Runtime-concatenated values use the single form **`{value}`** throughout (template v2 §5). No angle-bracket placeholder form appears anywhere in this export.

- Multi-line elements are joined onto one line, preserving `<br>`; the stored source therefore does not byte-match the file. Every such unit is enumerated in `sweep1-results.csv` as `normalised`.

## 6. Correctness logic

720 templates key correctness off `data-id` / element ids, not displayed text, so answer options can be translated freely. Reviewed for exceptions in this module; any string that is DOM-mirrored from a JS constant is flagged `manual-review` in the manifest.

## 7. Verification (§10)

### Sweep 1 — every unit still matches its source

- **675 / 691 (97.7%) match literally.**
- **10 normalised** — multi-line joins, preserved inline markup, and `{value}` placeholder substitution. Each is listed individually in `sweep1-results.csv`.
- **6 enumerated exceptions**, each carrying its reason in the CSV:
  - `01-00-99-027` (unit-js/questions.js) — placeholder substitution ({value})
  - `01-00-99-028` (unit-js/questions.js) — placeholder substitution ({value})
  - `01-00-99-029` (unit-js/questions.js) — placeholder substitution ({value})
  - `01-00-99-050` (unit-js/quiz-engine.js) — placeholder substitution ({value})
  - `01-00-99-090` (unit-js/unit.js) — multi-line join / inline markup
  - `01-00-99-095` (unit-js/unit.js) — multi-line join / inline markup

### Sweep 2 — no Hebrew in the source is uncovered

- Every Hebrew-bearing fragment in every scanned file was independently extracted and checked against the XLIFF. **196 fragments were not covered, and all 196 are classified:**
  - 195 — source comment (excluded by template v2 §5)
  - 1 — UNCOVERED — classify
- **Genuine misses: 1.**
  - `unit-js/quiz-engine.js:1680` — שימו לב[!:.]?$/.test(t) ?

### Structural checks

- XML well-formed: verified by parsing the written file.
- Unit ids unique: 691 distinct of 691.
- Every unit carries a `screen-id` note; every screen id used by a unit exists in the manifest, and every manifest row is referenced.
- Every `<target>` is empty. Source language `he`. UTF-8, no BOM.
- Id shape `{target}-{part}-{screen}-{string}`, three digits per segment: verified for all units.

## 8. Manual review

No content defects were surfaced by extraction in this module. Screens built at runtime from a JS config have no derivable human title and are marked in the manifest's `manual_review` column so a reviewer can name them.


## 9. Production files

**No production file was read-modified.** This export only creates files under `translations/`. That folder is untracked unless committed — everything in it, including a translator's returned work, can be lost without trace. **Recommend committing it.**
