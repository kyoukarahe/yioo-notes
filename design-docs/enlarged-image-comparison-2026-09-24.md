# Enlarged image comparison — linen pilot

## Scope and status

User approved combining enlarged matching regions and same-position original/applied switching. Applied to linen in the second SSR guide as a local pilot. Other comparison tables, original draft references and all image files remain unchanged. DRAFT_READY / WAITING_FOR_AUTHOR_FEEDBACK; no deployment, publication, commit or push.

## Authoring and implementation

`src/lib/content-security.mjs` is shared by Astro, manual publishing and private previews. A constrained blockquote produces a fieldset with two native radio controls:

```markdown
> [!image-compare]
>
> [![Original description](/notes/assets/posts/example/before.webp "crop=190,350,320,240,786,1065")](/notes/assets/posts/example/before.webp)
>
> [![Applied description](/notes/assets/posts/example/after.webp "crop=190,350,320,240,786,1065")](/notes/assets/posts/example/after.webp)
>
> Describe the inspected region and what to compare.
```

Crop metadata: left, top, width, height, source width, source height, in source pixels. Both images must describe the same crop and dimensions. The author must confirm actual image dimensions; the Markdown renderer does not load image binaries. This pilot uses 786×1065 assets and the 320×240 red-jacket region at (190,350).

The parser accepts only bounded integers, linked images with alt text and safe URLs; malformed blocks use ordinary safe quote rendering. Raw HTML stays escaped. CSS applies the crop; files are not edited. Each radio group gets an independent document-local identifier. Native arrows/Tab work without a comparison script, selected labels have text underlining as well as color, focus is visible, and touch labels are at least 44px high. The hidden image panel is absent from the accessibility tree. Clicking the displayed image opens the unchanged full card.

Scoped CSS lives in `src/styles/global.css`; build synchronization updates `public/notes/styles.css`. No shell/template fork was introduced.

## Verified locally

- Tests: `test:image-compare`, `test:guide-steps`, `test:security` passed. Parser checks include independent groups, equal crop geometry, malformed inputs, unsafe URL schemes and escaped raw HTML.
- `check`: 57 files, zero errors/warnings/hints. `build` and `verify:build` passed; six SSR guides remain outside the public build.
- Private preview/final check: six original draft references and 208 assets unchanged; 720 portable links valid. Previous prose comparison excludes the explicitly added comparison block/caption, rather than rewriting the historical Korean-editing output.
- Draft widths 1440, 390 and 360px: no horizontal document overflow or missing images. At 390px the enlarged crop is 317×237.75px and buttons are 44px high.
- Source-region DOM readback matches (190,350,320,240) within 0.01 pixel of browser rounding. Desktop pointer switching kept scrollY=4078 across both states; focused Left changed back to original at the same scroll position. Mobile pointer switching kept scrollY=3450.
- Full-card link was actually opened and resolved to stock-linen.webp. Browser warning/error log empty for the draft and existing-post regression tab.
- Current local Astro build: Notes index and LLM Wiki post visually checked at 1440px and 390px, with no overflow, clipping or missing article images.

## Limits

This is a real browser check of the private shared-renderer preview and existing local build, not production E2E. No physical mobile device or Safari tested. The linen difference remains subtle; comparison UI does not increase material intensity or fabricate texture. No other weak paper example was removed or recaptured.

## Accepted follow-up: guide 2 document revision

After approving the pilot, the author requested applying the approach to the document. The second guide now has seven groups: white/black/blue/gray core, linen, full and balanced white underprint. All use the same region; the first five use stock-none as baseline, while underprint uses stock-clear-pvc. Ten option descriptions precede their visuals. Broad-reflection stock tables, all full-card references and the entire three-state relief section remain unchanged. Other five guides and shared renderer/CSS were not edited in this follow-up.

The comparison checks covered the original explanation lines, tables, relief content and metadata.

Verification: seven groups switch independently in the actual browser; 14 crop images report natural dimensions 786×1065; all 76 image elements load; mobile pointer switching keeps scrollY=1321.5. Desktop 1440px, mobile 390px and narrow 360px show no document overflow or clipped content; controls are at least 44px tall. Existing local Notes index and LLM Wiki post also passed desktop/mobile visual checks. No warnings/errors observed. `test:image-compare`, `check` (58 files, no diagnostics), `build`, `verify:build`, source-preservation checks, 208 unchanged asset hashes and 744 portable links passed.

## Accepted follow-up: all relief comparisons

The relief comparison adds a third state to the same crop.

Use `[!relief-compare]` instead of `[!image-compare]`, followed by exactly three linked images in normal, emboss, deboss order, each with the same numeric `crop=` title. A caption may follow. Labels are fixed as `일반 / 양각 / 음각`; the legend is `양각·음각 확대 비교`. Native radio controls and the shared safe renderer need no comparison script. Invalid crops, missing/extra images and unsafe links fall back safely; raw HTML is not enabled. Regression tests cover mixed group IDs and old two-state behavior.

- Ten basic-pattern sets use `crop=240,560,320,240,786,1065`, showing jacket hem/skirt/leg boundaries. Baseline: stock-white-core.webp. The outer frame is outside this crop, so captions do not ask readers to inspect it.
- Four alpha sets use `crop=440,280,320,240,786,1065`, showing hair/background edges. Baseline: relief-alpha-normal.webp. Blind alpha can still look subtle; no effect enhancement or physical-depth claim is implied.
- All 40 unique image files are unchanged; total image instances are now 118. Twenty-one groups have 56 unique controls and one checked default each.

Verification completed:

- `test:image-compare`, `test:guide-steps`, `test:security`, `check` (59 files, no diagnostics), `build` (15 pages) and `verify:build` passed. Six unapproved SSR guides remain excluded.
- Removing the new comparison blocks and their UI instructions reproduced the original prose, metadata and tables.
- All 28 emboss/deboss choices across 14 groups were clicked in the actual browser and resolved to the expected visible source, one panel per group. Representative desktop pointer and native keyboard switching retained scrollY=14635.5; mobile pointer switching retained scrollY=23279. The actual alpha full-size link opened the expected deboss WebP. The existing original/applied control still switches independently.
- Draft at 1440/390/360px: no document overflow or missing images, three controls fit on mobile with minimum 44px height. Existing current-build Notes index and LLM Wiki post passed desktop/mobile visual checks. Browser warning/error logs were empty.
- Regenerated seven portable preview pages; all 208 asset hashes and 828 portable links passed. Other five draft bodies and original source references remain unchanged.

This is local shared-renderer and existing-build verification, not production E2E, physical-device/Safari coverage or physical print validation. No publication, asset promotion, deployment, scheduling, commit or push. Planning records preserve the before snapshot and completed verification for later review.
