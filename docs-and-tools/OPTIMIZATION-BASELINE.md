# Optimization baseline — 2026-11-29

Taken after hygiene (`7315ec9`) and the delivered metadata (`f2ac30b`), before any optimization
(ADDING-REPORTING-AND-RESUME §15.4 step 1), following methodica-science-temp-volume-01 (same engine family, same
tools). "Shipped" = the seven component folders, `unit-assets/`, `unit-css/`, `unit-js/` and the root `index.html`
(the package allowlist later drops the root redirect and the `.deckignore` files).

| | Bytes | Files |
|---|---|---|
| Shipped | 13,164,171 | 90 |
| Images (JPEG only) | 5,609,876 | 29 |
| Clips (MP4) | 4,287,688 | 9 |
| Narration (MP3, ~96 kbps) | 2,351,756 | 9 |
| HTML (seven pages) | 145,082 | 7 |
| `unit-css/styles.css` | 476,489 (9,474 lines) | 1 |
| `unit-js/` | 236,909 | 6 |
| SVG, fonts, `.deckignore` | 51,375 | 20 |

Per folder: 01 = 6,566,332 · 02 = 203,340 · 03 = 547,753 · 04 = 339,642 · 05 = 544,257 · 06 = 558,957 ·
07 = 1,190,304 · unit-assets = 2,499,601 · unit-css = 476,489 · unit-js = 236,909.

## Clips

| File | Size | Frame | kbps | Audio |
|---|---|---|---|---|
| 01 `yarden-pads.mp4` (s0, landing, with sound) | 766,135 | 1200×800, 25 fps, 3.5 s | 1,773 | yes (played unmuted) |
| 01 `yarden-thinking.mp4` (s9, with sound) | 1,073,135 | 1200×800, 25 fps, 6.0 s | 1,427 | yes (played unmuted) |
| `unit-assets/video/yarden-monster-selfie.mp4` | 535,787 | 800×450, 24 fps | 1,239 | no |
| `unit-assets/video/green-lift.mp4` | 525,369 | 600×580 | 813 | no |
| `unit-assets/video/green-stretch.mp4` | 427,976 | 376×640 | 685 | no |
| `unit-assets/video/green-popcorn.mp4` | 264,893 | 600×580 | 534 | no |
| `unit-assets/video/green-lab.mp4` | 265,899 | 600×580 | 412 | no |
| `unit-assets/video/green-boat.mp4` | 240,462 | 380×534 | 350 | no |
| `unit-assets/video/green-point.mp4` | 188,032 | 600×580 | 291 | no (named by nothing) |

## Images

29 JPEGs, no PNG. The photos are delivered at 1400–1536 px wide (19 files ≥ 170 KB); drawn boxes are measured in
`media-display-boxes.json` (optimization step "images").

Dead (named by nothing anywhere in the repo): `01/yarden-pads.jpg` (323,328), `01/yarden-thinking.jpg` (228,328),
`07/sami-phone.jpg` (177,855), `unit-assets/img/hint/cursor.svg`, `unit-assets/video/green-point.mp4` (188,032).

Byte-identical: `unit-assets/img/audio/pause-bar-1.svg` = `pause-bar-2.svg` (the two bars of the pause icon).

## Boot

Landing screen per component (budget ≈ 1 MB of media): 01 s0 = the clip 766,135 + its poster 183,714 (+ the
`narration-s0.mp3` 154,780, `preload="auto"`, which the guard does not count) — at the edge. The other landing screens
carry only small monster clips.

No `<img>` carries `loading="lazy"` (35 in the markup off the landing screens, 2 in the `questions.js` templates);
two hidden clips load at boot with an inline `src` (01 s9 `yarden-thinking.mp4`, 03 s16 `green-popcorn.mp4`).

## Code

- One `?v=` (`2026112911`) on the code references of all seven pages; a few media references carry their own
  (`?v=20261124d`, `?v=20261129`, `?v=3`).
- The engine's DEV bridge carries two hooks of other units (`carGoToStep`, `gGoToStep`, `engine.js`).

## Guard

`node _test/verify-assets.js` (ported from temp-volume-01): 347/390 on this baseline; the 43 failures are the work list
above.
