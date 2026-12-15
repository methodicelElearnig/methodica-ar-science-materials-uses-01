# Optimization report — 2026-11-29

Done before reporting pins the paths (ADDING-REPORTING-AND-RESUME §15.4), one class of file per commit,
following methodica-science-temp-volume-01 (same engine family, same tools). Baseline:
[OPTIMIZATION-BASELINE.md](OPTIMIZATION-BASELINE.md).

| | Before | After |
|---|---|---|
| Shipped size | 13.16 MB (90 files) | 8.84 MB (84 files) |
| Images (JPEG) | 5.61 MB (29) | 3.74 MB (26) |
| Clips | 4.29 MB (9) | 2.00 MB (8) |
| Narration (MP3) | 2.35 MB (9) | 2.35 MB (9), now loaded on demand |
| `styles.css` | 476,489 bytes | 305,615 bytes |

Per folder: 01 = 6.57 → 4.38 MB · 02 = 0.20 → 0.10 · 03 = 0.55 → 0.28 · 04 = 0.34 → 0.34 · 05 = 0.54 → 0.43 ·
06 = 0.56 → 0.56 · 07 = 1.19 → 0.77 · unit-assets = 2.50 → 1.43 · unit-css = 0.48 → 0.31.

## Steps

| Commit | What |
|---|---|
| `Optimization: baseline…` | `OPTIMIZATION-BASELINE.md` and the asset-contract guard `_test/verify-assets.js` (347/390 on the baseline) |
| `…5 unused media files deleted` | 917,575 bytes: 01 `yarden-pads.jpg`, `yarden-thinking.jpg` (the clips use their `-poster.jpg`), 07 `sami-phone.jpg`, `unit-assets/img/hint/cursor.svg`, `unit-assets/video/green-point.mp4` |
| `…one pause-bar.svg` | `pause-bar-2.svg` was byte-identical to `pause-bar-1.svg`; both bars draw `-1` |
| `…images at <= 2 x drawn box` | 4.68 → 3.55 MB (below) |
| `…six clips re-encoded` | 3.59 → 1.49 MB (below) |
| `…lazy images, data-src clips and preload=none narration` | the boot fetches only its landing screen's media (below) |
| `…styles.css pruned` | 476,489 → 305,615 bytes (below) |
| `…two stray dev-bridge hooks` | `carGoToStep` / `gGoToStep` (other units' screens) out of `engine.js` |

## Clips

`libx264 -profile:v high -preset slow -crf 24 -maxrate 440k -bufsize 880k -pix_fmt yuv420p -movflags +faststart`.

| File | Before | After | Frame | SSIM |
|---|---|---|---|---|
| 01 `yarden-pads.mp4` (s0, landing, plays with sound) | 766,135 | 230,079 | 1200×800 → 1136×758 (2 × its 568×379 box), AAC 64k | 0.951 (looked at 1:1) |
| 01 `yarden-thinking.mp4` (s9, with sound) | 1,073,135 | 383,469 | 1200×800 → 1112×742, AAC 64k | 0.969 |
| `yarden-monster-selfie.mp4` (03 s14, landing) | 535,787 | 218,661 | kept 800×450, `-an` | 0.981 |
| `green-lift.mp4` (02 s12, 07 s26, landing) | 525,369 | 272,432 | kept, `-an` | 0.992 |
| `green-stretch.mp4` (05 s21, landing) | 427,976 | 236,816 | kept, `-an` | 0.990 |
| `green-popcorn.mp4` (03 s16) | 264,893 | 149,452 | kept, `-an` | 0.993 |

`green-lab.mp4` (412 kbps) and `green-boat.mp4` (350 kbps) were already within budget and are untouched.

## Images

`docs-and-tools/reencode-media.py` (temp-volume-01's), rows in `reencode-rows.md`, boxes in `media-display-boxes.json`
measured in Chrome on every screen 0-28. JPEG q82 progressive; files under 100 KB untouched; a JPEG only re-encoded
(not resized) is kept unless it gains ≥ 10 %.

- **Resized to 2 × box (8):** `yarden-design`, `yarden-pads-done`, `first-aid`, `ella`, `yarden-friends`, `pit-snell`,
  `sami-video`, `sami-friends`.
- **Re-encoded at their size for ≥ 10 % (5):** the three zoomable lab photos `test-strength` / `test-elasticity` /
  `test-density` (`MU_POPUP_PHOTO`, `data-zoom`: the overlay draws up to ~1050×582, so they keep 1448–1536 px),
  `falling-phone`, `sami-smile`.
- **Kept (7):** the full-screen backdrops `school`, `playground` (1280-wide boxes), the two clip posters, `yarden-samples`
  (square cover box), `park`, `process-melting`. The photos were delivered at about q82, so a plain re-encode gains ~6 %.

Names unchanged: the CDN folder holds only a foreign 14.09 build, never this unit's media. **After the first deployment
a changed image or clip needs a new name.**

## Boot

- 33 `<img>` off the landing screens get `loading="lazy"`, and so do the two `questions.js` templates.
- The two hidden clips (01 s9, 03 s16) carry `data-src`. `goTo()` (temp-volume-01's block) gives a clip its `src`, and
  turns lazy images eager, the first time their screen opens.
- Narration plays only on a click (`muReadToggle`): `preload="none"` off the landing screen (markup s2, s27 and
  `muReadEnsure`'s template). Before this, 01's boot downloaded all seven tracks (~1.9 MB).

Boot media (Chrome, 2026-11-29):
- **01:** the s0 clip 230,079 + its poster 183,714 + `narration-s0.mp3` 154,780 + the s9 poster 117,657 + the
  narration/hint SVGs ≈ 0.69 MB. Chrome fetches a hidden `<video>`'s poster; left as is.
- **02–07:** the landing monster clip only (149–273 KB).

Browser walk of all 29 screens through `goTo`, served from a subpath: every visible image drawn, every clip with a
`src`, the three zoom wraps attach, no 404 or JS error.

## `styles.css`

`docs-and-tools/prune-css.js` (temp-volume-01's, unchanged) removed:
- 1,681 rules and 90 list selectors that name one of 687 classes or ids used nowhere
- 1,249 declarations that a later rule with the same selector always overrides
- 5 replaced `@keyframes`

First, by hand: one invalid rule, `.quiz-feedbox.is-correct) .mc-q8-char { … }`, which browsers already drop.

Proof: `_test/css-snapshot.js` in real Chrome (81 states, 18,030 element records) shows 0 differences against a second
run of the old stylesheet. The snapshot was extended here to drive the **embedded** scroll-screen questions and statement
rows. The only element that varies between any two runs is the click-hint sparks, whose positions are random by design.

## Not done

- **Narration MP3s** (2.35 MB, ~96 kbps stereo speech) are untouched. They now load only when played; a mono 64 kbps
  re-encode would save about a third, if wanted.
- **The s9 poster** loads at the boot of 01 (117 KB). It could move to a `data-poster` swapped in `goTo`.
- Minification: no sibling minifies.

## Guard

`node _test/verify-assets.js`: 379/379. Negative-tested with five mutations, all caught: a wrong-case path, a lazy
attribute dropped, a hidden clip with an inline `src`, a byte-identical copy, and a `?v=` that differs in one page.
