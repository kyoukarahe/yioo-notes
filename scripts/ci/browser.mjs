import assert from 'node:assert/strict';
import fs from 'node:fs';
import { chromium } from 'playwright';
import { uiText } from '../../src/lib/languages.mjs';
import { serve } from './serve.mjs';
import { hash, json } from './lib.mjs';

const release = JSON.parse(fs.readFileSync('output/ci/release.json', 'utf8'));
const external = process.env.NOTES_BASE_URL;
const server = external ? null : await serve('dist', 0);
const base = external ?? `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ headless: true });
const report = { commit: release.commit, renderer: release.renderer, base, footer: new URL(base).hostname === 'yioo.link' ? 'shared-runtime' : 'local-fallback', checks: [], passed: false };
const timeout = setTimeout(() => { console.error('Browser verification exceeded 5 minutes'); process.exit(1); }, 300_000);
const guide = '/notes/2026-09-23-ssr-card-maker-guide/';
const materials = '/notes/2026-09-23-ssr-card-maker-print-materials/';
try {
  // Read the actual preview responses, not a rebuilt copy or fixture server.
  let posts;
  for (const [file, digest] of Object.entries(release.files)) {
    const response = await fetch(`${base}/notes/${file}`, { signal: AbortSignal.timeout(20_000) });
    assert.equal(response.status, 200, file);
    const bytes = Buffer.from(await response.arrayBuffer());
    assert.equal(hash(bytes), digest, `Served release differs: ${file}`);
    if (file === 'posts.manifest.json') posts = JSON.parse(bytes).posts;
  }
  report.checks.push(`All ${Object.keys(release.files).length} served file hashes match the verified release`);
  function editions(url) {
    const source = posts.find(post => post.url === url);
    assert.equal(source?.lang, 'ko', url);
    const translations = posts.filter(post => post.translationOf === source.slug);
    assert.ok(translations.some(post => post.lang === 'en'), `Missing English edition of ${url}`);
    return [source, ...translations];
  }
  const guides = editions(guide);
  const printGuides = editions(materials);
  for (const width of [1440, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    // Do not generate analytics/ad events during production verification.
    await context.route(/google-analytics\.com|googletagmanager\.com|doubleclick\.net|googlesyndication\.com/, route => route.abort());
    const page = await context.newPage();
    page.setDefaultTimeout(15_000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => { if (response.url().startsWith(`${base}/notes/`) && response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
    async function layout(label) {
      await page.evaluate(() => document.fonts.ready);
      if (report.footer === 'shared-runtime') {
        const footer = page.locator('footer[data-yioo-global-footer="central"]');
        await footer.waitFor({ state: 'visible' });
        assert.equal(await footer.locator('a').count(), 6);
        assert.equal(await page.locator('[data-yioo-global-footer-fallback]').count(), 0);
        assert.ok(await page.locator('link[data-yioo-global-footer-style]').evaluate(link => Boolean(link.sheet)));
      }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, `${label}: horizontal overflow at ${width}`);
      const clipped = await page.locator('h1, .nav-links, .nav-links a, .footer-nav a, .post-list-link, .post-title, .article-content p, .article-content h2, .back-link, .article-languages, .article-toc li').evaluateAll(elements => elements.filter(el => {
        const r = el.getBoundingClientRect(); return r.width > 0 && (r.left < -1 || r.right > innerWidth + 1 || el.scrollWidth > el.clientWidth + 1);
      }).map(el => el.textContent.slice(0, 80)));
      assert.deepEqual(clipped, [], `${label}: clipped content`);
      await page.waitForFunction(() => [...document.images].every(img => img.complete && img.naturalWidth > 0));
      await page.screenshot({ path: `output/ci/screens/${width}-${label}.png` });
    }
    async function follow(locator, expected) {
      const href = await locator.getAttribute('href');
      await locator.click();
      await page.waitForURL(url => `${url.pathname}${url.hash}` === expected || url.pathname === expected);
      assert.ok(href, 'Navigable link required');
      await page.locator('h1').waitFor();
    }
    await page.goto(`${base}/notes/`, { waitUntil: 'networkidle' });
    if (report.footer === 'local-fallback') {
      assert.equal(await page.locator('[data-yioo-global-footer-fallback]').isVisible(), true);
      assert.equal(await page.locator('.footer-nav a').count(), 6);
    }
    await layout('index');
    const rows = await page.locator('.post-list-link').evaluateAll(links => links.map(link => ({
      lang: link.lang, badges: [...link.querySelectorAll('.post-lang-badge')].map(el => el.textContent),
      wordBreak: getComputedStyle(link.querySelector('.post-title')).wordBreak,
    })));
    assert.equal(rows.length, posts.length);
    for (const {lang, badges, wordBreak} of rows) {
      assert.deepEqual(badges, lang === 'ko' ? [] : [lang.toUpperCase()]);
      assert.equal(wordBreak, lang === 'ko' ? 'keep-all' : 'normal');
    }
    await follow(page.locator(`.post-list-link[href="${guide}"]`), guide);
    assert.equal(await page.locator('html').getAttribute('lang'), 'ko');
    await layout('guide');
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), `https://yioo.link${guide}`);
    const toc = page.locator('.article-toc a').first();
    const anchor = await toc.getAttribute('href');
    await toc.click();
    assert.equal(decodeURIComponent(new URL(page.url()).hash), anchor);
    const heading = page.locator(`[id="${anchor.slice(1)}"]`);
    assert.equal(await heading.isVisible(), true);
    for (const {lang, url} of guides.slice(1)) {
      await follow(page.locator(`.article-languages a[hreflang="${lang}"]`), url);
      assert.equal(await page.locator('html').getAttribute('lang'), lang);
      assert.equal(await page.locator('.back-link').innerText(), uiText(lang).allPosts);
      assert.equal(await page.locator('.article-toc summary').innerText(), uiText(lang).onThisPage);
      await layout(`guide-${lang}`);
      await follow(page.locator('.article-languages a[hreflang="ko"]'), guide);
    }
    const category = page.locator('.article-meta > a').first();
    await follow(category, await category.getAttribute('href'));
    assert.ok(await page.locator('.post-list-link').count() > 0);
    await page.goBack();
    const tag = page.locator('a.post-tag').first();
    await follow(tag, await tag.getAttribute('href'));
    assert.ok(await page.locator('.post-list-link').count() > 0);
    await page.goto(`${base}/notes/`);
    const essay = '/notes/2026-08-11-how-to-use-llm-wiki/';
    await follow(page.locator(`.post-list-link[href="${essay}"]`), essay);
    const related = page.locator('.related-posts a').first();
    await follow(related, await related.getAttribute('href'));
    assert.ok(await page.locator('.article-content').innerText());
    // Exercise both controls in every published print guide, including partial rollouts.
    for (const {url, lang} of printGuides) {
      await page.goto(`${base}/notes/`);
      await follow(page.locator(`.post-list-link[href="${url}"]`), url);
      assert.equal(await page.locator('html').getAttribute('lang'), lang);
      const ui = uiText(lang);
      for (const [kind, selector, legend, states] of [
        ['materials', '.image-compare:not(.image-compare--relief)', ui.imageComparison, [ui.before, ui.after]],
        ['relief', '.image-compare--relief', ui.reliefComparison, [ui.normal, ui.emboss, ui.deboss]],
      ]) {
        const comparison = page.locator(selector).first();
        assert.equal(await comparison.count(), 1, `Missing comparison group: ${url}`);
        assert.equal(await comparison.locator('legend').innerText(), legend);
        const labels = comparison.locator('label');
        assert.deepEqual(await labels.allTextContents(), states);
        for (let i = 0; i < states.length; i++) {
          await labels.nth(i).click();
          assert.equal(await comparison.locator('input').nth(i).isChecked(), true);
          assert.equal(await comparison.locator('.image-compare__panel').nth(i).isVisible(), true);
          assert.equal(await comparison.locator('.image-compare__panel:visible').count(), 1);
        }
        await layout(lang === 'ko' ? kind : `${kind}-${lang}`);
      }
    }
    assert.deepEqual(errors, [], `Browser errors at ${width}`);
    report.checks.push(`${width}px: index, guides (${guides.map(post => post.lang)}), category/tag/related/TOC navigation, images and 2/3-state comparisons (${printGuides.map(post => post.lang)})`);
    await context.close();
  }
  report.passed = true;
} catch (error) {
  report.failure = error.message;
  throw error;
} finally {
  clearTimeout(timeout);
  json('output/ci/browser.json', report);
  await browser.close();
  if (server) {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
}
console.log(`Browser verification passed (${report.footer}).`);
