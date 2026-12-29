import assert from "node:assert/strict";
import {
  postLanguage, translationSource, attachLanguageAlternates, languageBadge,
  languageName, ogLocale, categoryLabel, navLabel, footerLabel, uiText,
} from "../src/lib/languages.mjs";
import {renderMarkdownDocumentSafely} from "../src/lib/content-security.mjs";
import {renderRssFeed} from "../src/lib/feed.mjs";
import {verifyPostList} from "./verify-post-list.mjs";

assert.equal(postLanguage(undefined), "ko");
for (const lang of ["ko", "en", "ja"]) assert.equal(postLanguage(lang), lang);
for (const lang of ["english", "japanese", "jp", "", null]) assert.throws(() => postLanguage(lang), /Unsupported/);
assert.equal(languageName("ja"), "日本語");
assert.equal(ogLocale("ja"), "ja_JP");
const ja = uiText("ja");
assert.deepEqual(
  [ja.allPosts, ja.articleLanguage, ja.onThisPage, ja.tableOfContents, ja.skipToContent,
    ja.mainNavigation, ja.footerNavigation, ja.keepReading, ja.relatedPosts, ja.tags("記事")],
  ["記事一覧", "記事の言語", "目次", "記事の目次", "本文へスキップ", "メインメニュー", "フッターメニュー", "続けて読む", "関連記事", "記事のタグ"],
);
assert.deepEqual(["implementation", "finance", "other"].map(id => categoryLabel({id, label:"fallback"}, "ja")),
  ["AIと実装", "金融", "fallback"]);
const links = ["/", "/tools/", "/notes/", "/terms.html", "/privacy_policy.html", "/contact.html", "/unknown/"];
assert.deepEqual(links.map(href => footerLabel({href, label:"fallback"}, "ja")),
  ["Yioo ホーム", "ツール", "ノート", "利用規約", "プライバシーポリシー", "お問い合わせ", "fallback"]);
assert.deepEqual(links.slice(0, 4).map(href => navLabel({href, label:"fallback"}, "ja")),
  ["ホーム", "ツール", "ノート", "fallback"]);
assert.equal(translationSource("source-ko"), "source-ko");
assert.throws(() => translationSource("../private"));
const post = (slug, lang, translationOf) => ({slug, lang, translationOf, url:`/notes/${slug}/`, canonicalUrl:`https://yioo.link/notes/${slug}/`, title:slug, summary:slug, date:"2026-10-15", tags:[]});
const pair = attachLanguageAlternates([post("source", "ko"), post("translated", "en", "source")]);
for (const item of pair) assert.deepEqual(item.alternates.map(peer => peer.lang), ["en", "ko"]);
const group = attachLanguageAlternates([post("source", "ko"), post("source-ja", "ja", "source"), post("source-en", "en", "source")]);
const expectedPeers = [group[2], group[1], group[0]].map(({lang, url, canonicalUrl}) => ({lang, url, canonicalUrl}));
for (const item of group) assert.deepEqual(item.alternates, expectedPeers);

const enBadge = '<span class="post-lang-badge" aria-label="English">EN</span>';
const jaBadge = '<span class="post-lang-badge" aria-label="日本語">JA</span>';
assert.equal(languageBadge("ko"), "");
assert.equal(languageBadge("en"), enBadge);
assert.equal(languageBadge("ja"), jaBadge);
const list = group.map(({lang, url, title}) =>
  `<a class="post-list-link" href="${url}" lang="${lang}"><span class="post-title">${languageBadge(lang)}${title}</span></a>`
).join("\n");
verifyPostList(list, group, "mixed list");
for (const [badge, wrong] of [[enBadge, jaBadge], [jaBadge, enBadge]]) {
  for (const replacement of ["", wrong, badge.replace("aria-label=", "title="), badge + badge]) {
    assert.throws(() => verifyPostList(list.replace(badge, replacement), group, "bad badge"), /incorrect language badge/);
  }
  assert.throws(() => verifyPostList(list.replace(">source</", `>${badge}source</`), group, "badge on KO"), /incorrect language badge/);
}
assert.throws(() => attachLanguageAlternates([...group, post("other-ja", "ja", "source")]), /Duplicate ja/);
assert.throws(() => attachLanguageAlternates([...pair, post("ja", "ja", "translated")]), /Invalid or unpublished/);
assert.deepEqual(attachLanguageAlternates([post("standalone", "ko")])[0].alternates, []);
for (const invalid of [
  [post("orphan", "en", "missing")],
  [post("self", "en", "self")],
  [post("source", "ko"), post("same", "ko", "source")],
  [post("source", "ko"), post("one", "en", "source"), post("two", "en", "source")],
  [post("source", "ko"), post("one", "en", "source"), post("two", "ko", "one")],
]) assert.throws(() => attachLanguageAlternates(invalid));

const image = name => `[![${name}](/notes/${name}.png "crop=0,0,20,20,40,40")](/notes/${name}.png)`;
const comparison = `> [!image-compare]\n>\n> ${image("before")}\n>\n> ${image("after")}\n`;
const relief = `> [!relief-compare]\n>\n> ${image("normal")}\n>\n> ${image("emboss")}\n>\n> ${image("deboss")}\n`;
for (const [lang, expected] of [
  ["ko", ["확대 이미지 비교", "원본", "적용", "양각·음각 확대 비교", "일반", "양각", "음각"]],
  ["en", ["Close-up comparison", "Before", "After", "Emboss and deboss close-up", "No relief", "Emboss", "Deboss"]],
  ["ja", ["拡大比較", "変更前", "変更後", "エンボス・デボス拡大比較", "なし", "エンボス", "デボス"]],
]) {
  const {html} = renderMarkdownDocumentSafely(comparison + "\n" + relief, {lang});
  assert.deepEqual([...html.matchAll(/<(legend|label)\b[^>]*>(.*?)<\/\1>/g)].map(match => match[2]), expected);
}
const site = {baseUrl:"https://yioo.link", title:"Yioo Notes", description:"Notes"};
const mixed = renderRssFeed(group, site);
assert.ok(!mixed.includes("<language>"));
for (const lang of ["en", "ja", "ko"]) assert.ok(mixed.includes(`<item xml:lang="${lang}">`));
assert.ok(renderRssFeed([pair[0]], site).includes("<language>ko</language>"));
console.log("[languages] reciprocal published pairs and trios, list badges, invalid references, localized controls and mixed-language RSS passed");
