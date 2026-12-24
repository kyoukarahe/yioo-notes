# Illustrated guide steps — 2026-09-23

## Scope and choice

User approved actual SSR menu captures and screenshot-left/explanation-right layout in the first draft. Preserve existing prose, original guides and other five revisions. No publication, deployment, schedule or Git writes are authorized.

Use a small semantic Markdown callout instead of raw HTML or a table. Narrow screens stack image before copy. A CSS focus rectangle keeps the actual screenshot unmodified and scales with it. Main instructions go beside the image; detailed caveats stay below. This is a scoped article component, not a site redesign or a full design scorecard.

## Authoring

```markdown
> [!guide-step]
>
> [![선택할 메뉴 설명](/notes/assets/posts/example/menu.png "focus=2,3,90,12")](/notes/assets/posts/example/menu.png)
>
> 메뉴를 선택하고 설정을 바꿉니다.
```

- Exact first paragraph marker, one image (optionally linked) as the next paragraph, then existing Markdown copy.
- `focus=left,top,width,height` uses percentages of the cropped image. It is optional. Values must be finite, nonnegative and entirely inside the image; width/height must be positive. Arbitrary styles are never accepted.
- Keep full-size image links and descriptive alternative text. Do not communicate the action through color alone: repeat the menu/button name in prose.
- Keep unapproved images under `content/drafts/assets/{slug}`. Promote only through the separately approved publishing workflow.
- Desktop two-column layout; 760px and narrower one column. Existing prose width and ordinary images/tables/quotes stay unchanged.

## Rendering and safety

`src/lib/content-security.mjs` owns the callout renderer. Astro (`src/lib/posts.ts`) and manual publishing (`scripts/publish-posts.mjs`) already consume this same function. Both load the synchronized `/notes/styles.css`. No duplicated draft-only rendering logic was introduced.

Raw HTML remains escaped. Existing URL allowlists apply to image and link URLs. Malformed structures retain ordinary blockquote behavior. Invalid focus metadata cannot become inline CSS. `npm.cmd run test:guide-steps` covers layout structure, fallback, numeric bounds, unsafe URL/HTML handling, nested Markdown and heading registration.

## Verification actually performed

- Notes base HEAD: `60467c34ae29559d00d45fabac19278fc38d3c32`, dirty tree preserved.
- Actual public SSR UI captures: seven menu states. No generated product UI. Existing source image loaded for enabled export controls; no download/restore E2E claimed.
- Crop readback: seven exact decoded pixel regions. New files total 270874 bytes. Focus is an HTML/CSS overlay, not baked into PNG.
- Original source drafts: 6 unchanged; existing asset hashes: 201 unchanged; new captures: 7 verified; portable links: 716 valid. First draft prose is unchanged apart from structural placement; other five canonical bodies still match their earlier edited outputs.
- `test:guide-steps`, `test:security`, `check` (55 files, zero diagnostics), `build`, `verify:build`: PASS.
- Isolated draft: 1440×1000, 390×844, 360×740. All 8 images loaded; all 7 steps aligned side-by-side on desktop and stacked on mobile; no overflow or clipped prose. PNG image link opened its original 414×314 file.
- Existing Notes index and LLM Wiki post through local Astro preview: 1440×1000 and 390×844, no overflow/clipping/missing images. Console warning/error lists empty for both draft and existing post.
- No draft pages/assets in `content/posts`, `public/notes/assets/posts` or the Astro build. No production verification, upload, commit or push.

## Tool limitations

The browser screenshot clip option returned a scaled region, so capture full viewport and crop observed DOM coordinates instead. Full screenshot dimensions can differ slightly from the CSS viewport; map coordinates to the actual PNG dimensions, then verify exact cropped pixels.

Direct browser automation of local `file:` HTML was blocked. Verification used a loopback-only preview rendering the approved draft sources with an explicit page/asset allowlist, not unrestricted filesystem serving. Portable HTML remains available for manual opening. The live shared-footer service was not deployed or changed.
