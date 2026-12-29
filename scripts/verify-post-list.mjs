import assert from "node:assert/strict";
import { languageBadge } from "../src/lib/languages.mjs";

export function verifyPostList(html, posts, label) {
  const expected = new Map(posts.map(post => [post.url, post.lang ?? "ko"]));
  const links = html.matchAll(/<a class="post-list-link" href="([^"]+)" lang="([^"]+)">([\s\S]*?)<\/a>/g);
  for (const [, url, lang, content] of links) {
    assert.equal(lang, expected.get(url), `${label}: unexpected post or language for ${url}`);
    expected.delete(url);
    const badge = languageBadge(lang);
    assert.ok(content.includes(`<span class="post-title">${badge}`), `${label}: incorrect language badge for ${url}`);
    assert.equal(content.match(/class="post-lang-badge"/g)?.length ?? 0, badge ? 1 : 0, `${label}: incorrect language badge count for ${url}`);
  }
  assert.equal(expected.size, 0, `${label}: missing links for ${[...expected.keys()].join(", ")}`);
  assert.equal(
    html.match(/class="post-lang-badge"/g)?.length ?? 0,
    posts.filter(post => languageBadge(post.lang)).length,
    `${label}: incorrect language badge count`,
  );
}
