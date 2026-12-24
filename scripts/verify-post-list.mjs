import assert from "node:assert/strict";

const englishBadge = '<span class="post-lang-badge" aria-label="English">EN</span>';

export function verifyPostList(html, posts, label) {
  const expected = new Map(posts.map(post => [post.url, post.lang ?? "ko"]));
  const links = html.matchAll(/<a class="post-list-link" href="([^"]+)" lang="([^"]+)">([\s\S]*?)<\/a>/g);
  for (const [, url, lang, content] of links) {
    assert.equal(lang, expected.get(url), `${label}: unexpected post or language for ${url}`);
    expected.delete(url);
    const hasBadge = content.includes(`<span class="post-title">${englishBadge}`);
    assert.equal(hasBadge, lang === "en", `${label}: incorrect language badge for ${url}`);
  }
  assert.equal(expected.size, 0, `${label}: missing links for ${[...expected.keys()].join(", ")}`);
  assert.equal(
    html.match(/class="post-lang-badge"/g)?.length ?? 0,
    posts.filter(post => post.lang === "en").length,
    `${label}: incorrect language badge count`,
  );
}
